import {test,expect} from '@playwright/test';

test.use({baseURL:'http://127.0.0.1:4173'});
test('production shell opens unvisited modules offline, plays local audio and preserves drafts',async({page,context})=>{
  test.setTimeout(60000);
  await page.goto('/');
  await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}))});
  await context.setOffline(true);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const route of ['lifemap','health-card','accessibility']){
    await page.goto('/#/'+route);
    await expect(page.locator('.community-page')).toBeVisible();
  }
  const audioDurations=await page.evaluate(async()=>{
    const cache=await caches.open('manyam-community-v6');
    const urls=(await cache.keys()).map(r=>r.url).filter(url=>url.endsWith('.mp3'));
    return Promise.all(urls.map(url=>new Promise((resolve,reject)=>{const audio=new Audio(url);audio.onloadedmetadata=()=>resolve(audio.duration);audio.onerror=()=>reject(Error('Bundled audio failed: '+url));audio.load()})));
  });
  expect(audioDurations).toHaveLength(26);expect(audioDurations.every(d=>d>1)).toBe(true);
  await page.goto('/#/pain-map');
  await page.locator('.interactive-body-map').getByRole('button',{name:'Head',exact:true}).click();
  await page.getByLabel('Pain duration',{exact:true}).fill('2');
  await page.getByLabel('Pain description',{exact:true}).fill('Demo offline draft');
  await page.getByLabel('I confirm this symptom record is synthetic.').check();
  await page.getByRole('button',{name:'Save draft',exact:true}).click();
  await expect(page.getByText('Pain draft saved offline.')).toBeVisible();
  await page.reload();
  await page.getByRole('button',{name:'Edit',exact:true}).click();
  await expect(page.getByLabel('Pain description',{exact:true})).toHaveValue('Demo offline draft');
  await expect(page.getByRole('button',{name:'Retry demo sync',exact:true})).toBeDisabled();
  await context.setOffline(false);
  await page.getByRole('button',{name:'Retry demo sync',exact:true}).click();
  await expect(page.getByRole('button',{name:'Retry demo sync',exact:true})).toHaveCount(0);
  expect(errors).toEqual([]);
});
