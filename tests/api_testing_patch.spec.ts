import { test, expect} from '@playwright/test';

const baseUrl = 'https://jsonplaceholder.typicode.com/posts/1';
test ('test satu field pakai patch' , async ({ request }) => {
    // new title
    const newTitle = 'Judul diperbarui pakai patch';

    const response = await request.patch(baseUrl, {
        data: {
            title: newTitle,
        }
    })

    expect(response.status()).toBe(200);
    const responseBody = await response.json();

    // validasi title
    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe(newTitle);
    expect(responseBody.body).toBeTruthy();

})