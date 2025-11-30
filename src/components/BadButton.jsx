import { useState, useEffect } from 'react';
import { Button, Modal, message, Input, Form } from 'antd';

const BadButton = ({ label = 'Нажми меня' }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState('');
  const [validationError, setValidationError] = useState('');
  const [savedData, setSavedData] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('badButtonData');
    if (saved) {
      setSavedData(JSON.parse(saved));
      console.log('Данные загружены из localStorage:', saved);
    }
  }, []);

  useEffect(() => {
    if (clickCount > 0) {
      console.log(`Кнопка была нажата ${clickCount} раз`);
      console.log('Текущее время:', new Date().toISOString());
      console.log('User Agent:', navigator.userAgent);
    }
  }, [clickCount]);

  const validateInput = (input) => {
    console.log('Выполняется валидация:', input);
    
    if (!input || input.trim() === '') {
      setValidationError('Поле не может быть пустым');
      message.error('Ошибка валидации: пустое поле');
      return false;
    }
    
    if (input.length < 3) {
      setValidationError('Минимум 3 символа');
      message.warning('Слишком короткий ввод');
      return false;
    }
    
    if (input.length > 50) {
      setValidationError('Максимум 50 символов');
      message.warning('Слишком длинный ввод');
      return false;
    }
    
    if (!/^[a-zA-Zа-яА-Я0-9\s]+$/.test(input)) {
      setValidationError('Только буквы и цифры');
      message.error('Недопустимые символы');
      return false;
    }
    
    setValidationError('');
    return true;
  };

  const sendDataToServer = async (data) => {
    console.log('Отправка данных на сервер...', data);
    setLoading(true);
    
    try {
      // Имитация сетевого запроса
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // Имитация случайных ошибок
          if (Math.random() > 0.7) {
            reject(new Error('Ошибка сервера'));
          } else {
            resolve();
          }
        }, 2000);
      });
      
      console.log('Данные успешно отправлены!');
      message.success('Данные сохранены на сервере!');
      return true;
    } catch (error) {
      console.error('Ошибка при отправке:', error);
      message.error('Не удалось сохранить данные');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const saveToLocalStorage = (data) => {
    console.log('Сохранение в localStorage:', data);
    const newData = [...savedData, { value: data, timestamp: Date.now() }];
    setSavedData(newData);
    localStorage.setItem('badButtonData', JSON.stringify(newData));
    message.info('Данные сохранены локально');
  };

  const handleMainButtonClick = () => {
    setClickCount(prev => prev + 1);
    console.log('=== КЛИК ПО ГЛАВНОЙ КНОПКЕ ===');
    console.log('Счетчик кликов:', clickCount + 1);
    
    if ((clickCount + 1) % 5 === 0) {
      message.warning(`Вы нажали кнопку ${clickCount + 1} раз! Может хватит?`);
    }
    
    setIsModalOpen(true);
  };

  const handleSubmit = async () => {
    console.log('=== НАЧАЛО ОБРАБОТКИ ФОРМЫ ===');
    
    if (!validateInput(userData)) {
      console.log('Валидация провалена');
      return;
    }
    
    console.log('Валидация пройдена успешно');
    
    const success = await sendDataToServer(userData);
    
    if (success) {
      saveToLocalStorage(userData);
      
      setIsModalOpen(false);
      setUserData('');
      
      console.log('=== ОБРАБОТКА ЗАВЕРШЕНА УСПЕШНО ===');
    } else {
      console.log('=== ОБРАБОТКА ПРОВАЛЕНА ===');
    }
  };

  const handleModalClose = () => {
    console.log('Закрытие модального окна');
    setIsModalOpen(false);
    setUserData('');
    setValidationError('');
    message.info('Модальное окно закрыто');
  };

  const handleClearAll = () => {
    console.log('=== ОЧИСТКА ВСЕХ ДАННЫХ ===');
    localStorage.removeItem('badButtonData');
    setSavedData([]);
    setClickCount(0);
    message.success('Все данные очищены!');
  };

  return (
    <div style={{ padding: '20px' }}>
      <Button 
        type="primary" 
        onClick={handleMainButtonClick}
        size="large"
      >
        {label} (Кликов: {clickCount})
      </Button>

      {savedData.length > 0 && (
        <Button 
          danger 
          onClick={handleClearAll}
          style={{ marginLeft: '10px' }}
        >
          Очистить данные ({savedData.length})
        </Button>
      )}

      <Modal
        title="Введите данные"
        open={isModalOpen}
        onOk={handleSubmit}
        onCancel={handleModalClose}
        confirmLoading={loading}
        okText="Сохранить"
        cancelText="Отмена"
      >
        <Form layout="vertical">
          <Form.Item
            label="Ваши данные"
            validateStatus={validationError ? 'error' : ''}
            help={validationError}
          >
            <Input
              placeholder="Введите текст"
              value={userData}
              onChange={(e) => setUserData(e.target.value)}
              disabled={loading}
            />
          </Form.Item>
        </Form>

        {savedData.length > 0 && (
          <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0', borderRadius: '4px' }}>
            <strong>Сохраненные данные:</strong>
            <ul>
              {savedData.map((item, index) => (
                <li key={index}>
                  {item.value} - {new Date(item.timestamp).toLocaleTimeString()}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default BadButton;

