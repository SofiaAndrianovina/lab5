import axios from 'axios';

async function makeRequest() {
    try {
        console.log('Отправляю запрос в Node.js к API...');
        const response = await axios.get('https://json.geoiplookup.io');
        console.log('Успех в Node.js!');
        console.log('Статус ответа:', response.status);
        console.log('Данные с API:', response.data);
    } catch (error) {
        console.error('Ошибка в Node.js:', error.message);
    }
}

makeRequest();