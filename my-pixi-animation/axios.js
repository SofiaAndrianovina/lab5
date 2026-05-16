// request.js
import axios from 'axios';

async function makeRequest() {
    try {
        console.log('Отправляю запрос в Node.js...');
        const response = await axios.get('https://vk.com');
        console.log('✅ Успех в Node.js!');
        console.log('Статус ответа:', response.status);
        console.log('Первые 200 символов HTML:', response.data.substring(0, 200));
    } catch (error) {
        console.error('❌ Ошибка в Node.js:', error.message);
    }
}

makeRequest();