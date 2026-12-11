import { test, expect} from '@playwright/test';

test ('belajar automation API - Method POST', async ({ request }) => {
    // siapkan request body
    const requestBody = {
        title: 'Belajar API Automation',
        body: 'Saya sedang belajar Playwright API Testing',
        userId: 1
    }
   
    // deklarasi respons untuk menerima request post
    const response = await request.post
    ('https://jsonplaceholder.typicode.com/posts',
        {
            data: requestBody
        }
    );

    // validasi status code
    expect(response.status()).toBe(201);

    // ambil response body
    const responseBody = await response.json();

    // validasi response body 
    expect(responseBody.title).toBe('Belajar API Automation');
    expect(responseBody.body).toBe('Saya sedang belajar Playwright API Testing');
    expect(responseBody.userId).toBe(1);
    expect(responseBody.id).toBeTruthy();
})