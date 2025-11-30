import { Button } from 'antd';
import { 
  CheckCircleOutlined, 
  CloseCircleOutlined, 
  ClockCircleOutlined, 
  ExclamationCircleOutlined,
  LoadingOutlined 
} from '@ant-design/icons';

const BadStatusButton = ({ status, onClick }) => {
  const getButtonText = () => {
    switch (status) {
      case 'success':
        return 'Успешно выполнено';
      case 'error':
        return 'Произошла ошибка';
      case 'warning':
        return 'Внимание!';
      case 'pending':
        return 'Ожидание...';
      case 'loading':
        return 'Загрузка...';
      case 'info':
        return 'Информация';
      default:
        return 'Неизвестный статус';
    }
  };

  const getButtonStyle = () => {
    switch (status) {
      case 'success':
        return {
          backgroundColor: '#52c41a',
          borderColor: '#52c41a',
          color: '#fff',
          fontWeight: 'bold'
        };
      case 'error':
        return {
          backgroundColor: '#ff4d4f',
          borderColor: '#ff4d4f',
          color: '#fff',
          fontWeight: 'bold',
          textDecoration: 'underline'
        };
      case 'warning':
        return {
          backgroundColor: '#faad14',
          borderColor: '#faad14',
          color: '#000',
          fontWeight: 'bold',
          textTransform: 'uppercase'
        };
      case 'pending':
        return {
          backgroundColor: '#d9d9d9',
          borderColor: '#d9d9d9',
          color: '#595959',
          fontStyle: 'italic'
        };
      case 'loading':
        return {
          backgroundColor: '#1890ff',
          borderColor: '#1890ff',
          color: '#fff',
          animation: 'pulse 1.5s infinite'
        };
      case 'info':
        return {
          backgroundColor: '#13c2c2',
          borderColor: '#13c2c2',
          color: '#fff'
        };
      default:
        return {
          backgroundColor: '#bfbfbf',
          borderColor: '#bfbfbf',
          color: '#000'
        };
    }
  };

  const getIcon = () => {
    switch (status) {
      case 'success':
        return <CheckCircleOutlined style={{ fontSize: '18px' }} />;
      case 'error':
        return <CloseCircleOutlined style={{ fontSize: '18px' }} />;
      case 'warning':
        return <ExclamationCircleOutlined style={{ fontSize: '18px' }} />;
      case 'pending':
        return <ClockCircleOutlined style={{ fontSize: '18px' }} />;
      case 'loading':
        return <LoadingOutlined style={{ fontSize: '18px' }} />;
      case 'info':
        return <CheckCircleOutlined style={{ fontSize: '18px', color: '#fff' }} />;
      default:
        return null;
    }
  };

  const handleClick = (e) => {
    if (status === 'loading' || status === 'pending') {
      console.log('Кнопка заблокирована, операция в процессе');
      e.preventDefault();
      return;
    }

    if (status === 'error') {
      console.error('Клик по кнопке с ошибкой!');
      alert('Произошла ошибка! Обратитесь к администратору.');
    }

    if (status === 'warning') {
      const confirmed = window.confirm('Вы уверены? Это действие может быть опасным!');
      if (!confirmed) {
        e.preventDefault();
        return;
      }
    }

    if (status === 'success') {
      console.log('✓ Успешное действие');
    }

    onClick && onClick(e);
  };

  const getButtonSize = () => {
    if (status === 'error' || status === 'warning') {
      return 'large';
    }
    if (status === 'loading') {
      return 'middle';
    }
    return 'default';
  };

  const renderAdditionalInfo = () => {
    switch (status) {
      case 'error':
        return (
          <div style={{ 
            color: '#ff4d4f', 
            fontSize: '12px', 
            marginTop: '5px',
            fontWeight: 'bold' 
          }}>
            ⚠ Ошибка требует внимания
          </div>
        );
      case 'warning':
        return (
          <div style={{ 
            color: '#faad14', 
            fontSize: '12px', 
            marginTop: '5px' 
          }}>
            ⚡ Будьте осторожны
          </div>
        );
      case 'success':
        return (
          <div style={{ 
            color: '#52c41a', 
            fontSize: '12px', 
            marginTop: '5px' 
          }}>
            ✓ Все прошло успешно
          </div>
        );
      case 'loading':
        return (
          <div style={{ 
            color: '#1890ff', 
            fontSize: '12px', 
            marginTop: '5px',
            fontStyle: 'italic' 
          }}>
            Пожалуйста, подождите...
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ margin: '10px 0' }}>
      <Button
        style={getButtonStyle()}
        size={getButtonSize()}
        onClick={handleClick}
        icon={getIcon()}
        disabled={status === 'loading' || status === 'pending'}
      >
        {getButtonText()}
      </Button>
      {renderAdditionalInfo()}
    </div>
  );
};

export default BadStatusButton;

