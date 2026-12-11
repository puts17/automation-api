import {test, expect} from '@playwright/test';
const baseUrl = "https://jsonplaceholder.typicode.com/posts/1";

// test endpoint tersebut dan methode PUT

// step 1 : buat testcases 
test("test api dengan method PUT", async ({ request }) => {
  // mengambil data yang ada saat ini
  const getResponse = await request.get(baseUrl);
  // validasi status code : 200 (getResponse / data saat ini)
  expect(getResponse.status()).toBe(200);
  // existing data
  const existingData = await getResponse.json();

  // susun payload baru dengan mengganti nama value
  const payload = {
    userId: 19,
    id: 1,
    title: "Hai kita baru saja mengubah value response endpoint ini",
    body: "okee ini hasilnya passed"
  }

  // kirim put dengan response / payload baru
  const putResponse = await request.put(baseUrl, {
    data: payload,
  });
  expect(putResponse.status()).toBe(200);

  // validasi response payload sudah update
  const responseBody = await putResponse.json();
  expect(responseBody.id).toBe(payload.id);
  expect(responseBody.userId).toBe(payload.userId);
  expect(responseBody.title).toBe(payload.title);
  expect(responseBody.body).toBe(payload.body);
});