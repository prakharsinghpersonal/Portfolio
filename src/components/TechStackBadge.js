



// TechStackBadge.js
// Add this component to your project cards to show the technologies used
import React from 'react';

const TechStackBadge = ({ tech, theme }) => {
  const getColor = () => {
    const colors = {
      // Game Development
      Unity: '#000000',
      'Unreal': '#0e1128',
      'C#': '#239120',
      'C++': '#00599c',
      VR: '#ff6b35',
      AR: '#ff8c42',
      'Game Development': '#8e44ad',
      'Mobile': '#34495e',
      
      // Web Development
      React: '#61dafb',
      'React.js': '#61dafb',
      JavaScript: '#f7df1e',
      'JavaScript ES6+': '#f7df1e',
      'CSS3': '#1572b6',
      'HTML5': '#e34f26',
      
      // AI/ML
      Python: '#3776ab',
      'TensorFlow': '#ff6f00',
      'PyTorch': '#ee4c2c',
      'Scikit-learn': '#f7931e',
      'OpenAI': '#10a37f',
      'AI Agents': '#9c27b0',
      'Multi-Agent Systems': '#673ab7',
      NLP: '#2196f3',
      'LangChain': '#00b894',
      'Vector Embeddings': '#6c5ce7',
      'Transformer Models': '#e74c3c',
      'Machine Learning': '#27ae60',
      'Deep Learning': '#8e44ad',
      'Computer Vision': '#f39c12',
      'Neural Networks': '#e67e22',
      LGBM: '#3498db',
      'Random Forest': '#16a085',
      'Bayesian Networks': '#9b59b6',
      'Decision Theory': '#34495e',
      'Sports Analytics': '#1abc9c',
      
      // Medical AI & Healthcare
      'Medical AI': '#e74c3c',
      'Healthcare AI': '#e74c3c',
      'Medical NLP': '#3498db',
      'Clinical Text Processing': '#9b59b6',
      'Pharmacovigilance': '#e67e22',
      'Medical Text Classification': '#16a085',
      'Named Entity Recognition': '#f39c12',
      'Text Classification': '#8e44ad',
      'i2b2 Dataset': '#1abc9c',
      'Longformer': '#e74c3c',
      'Transformers': '#ff6f00',
      'Hugging Face': '#ff8c42',
      'Document Processing': '#6c5ce7',
      'Vector Storage': '#00b894',
      'AstraDB': '#3498db',
      'Streamlit': '#ff6b6b',
      'CrewAI': '#9c27b0',
      
      // Reinforcement Learning & Game AI
      'Reinforcement Learning': '#ff5722',
      'PPO Algorithm': '#ff9800',
      'Gymnasium': '#4caf50',
      'Stable-Baselines3': '#2196f3',
      'Pygame': '#9c27b0',
      'Game AI': '#e91e63',
      'Collision Detection': '#16a085',
      'Reward Engineering': '#e74c3c',
      
      // Computer Vision & Health AI
      'OpenCV': '#5c6bc0',
      'MediaPipe': '#ff7043',
      'Pose Detection': '#26a69a',
      'Real-time Analysis': '#42a5f5',
      'Health AI': '#66bb6a',
      'Fitness Tracking': '#ab47bc',
      'NumPy': '#4caf50',
      'Webcam Integration': '#ff9800',
      'Angle Calculation': '#795548',
      'State Machine': '#607d8b',
      
      // Research & Financial Modeling
      'Time Series Analysis': '#8bc34a',
      'ARIMA': '#ff9800',
      'Prophet': '#9c27b0',
      'LSTM': '#f44336',
      'GRU': '#e91e63',
      'XGBoost': '#00bcd4',
      'Cryptocurrency': '#ffc107',
      'Financial Modeling': '#795548',
      'Statistical Analysis': '#607d8b',
      'Published Research': '#3f51b5',
      
      // Portfolio & Web Development
      'Portfolio Development': '#607d8b',
      'Framer Motion': '#ff6b6b',
      'Responsive Design': '#4caf50',
      'Performance Optimization': '#ff9800',
      'Modern CSS': '#2196f3',
      'Interactive UI': '#9c27b0',
      
      // Cloud & Services
      Azure: '#0078d4',
      'Azure OpenAI': '#0078d4',
      'Azure Speech Services': '#0078d4',
      'Cosmos DB': '#0078d4',
      Flask: '#000000',
      FastAPI: '#009688',
      PostgreSQL: '#336791',
      Celery: '#7fbf3f',
      Redis: '#d82c20',
      Whisper: '#6a5acd',
      Docker: '#2496ed',
      Pytest: '#0a9edc',
      
      // Supply Chain & Data Pipeline
      'MongoDB': '#47a248',
      'Snowflake': '#29b5e8',
      'Supply Chain AI': '#ff6b35',
      'Real-time Analytics': '#4caf50',
      'Data Pipeline': '#2196f3',
      'Mission Control Dashboard': '#9c27b0',
      'OpenAI GPT': '#10a37f',
      
      // Blockchain
      'Solana': '#9945ff',
      'Ethereum': '#627eea',
      'Web3': '#f16822',
      'Blockchain': '#21bf73',
      'NFT': '#ff6b6b',
      
      // Databases & Tools
      'Pinecone': '#000000',
      'Context API': '#61dafb',
      'SerpAPI': '#4285f4',
      'Cargo': '#dea584',
      'Rust': '#ce422b',
      'MetaHuman': '#313131',
      'Omniverse': '#76b900',
      'Healthcare': '#e74c3c',
      'DPT': '#3498db',
      'UNet': '#9b59b6',
      'ResNet': '#e67e22',
      
      default: '#888888'
    };
    
    return colors[tech] || colors.default;
  };
  
  const getTextColor = (bgColor) => {
    // Simple function to determine if text should be white or black based on background brightness
    const r = parseInt(bgColor.substr(1, 2), 16);
    const g = parseInt(bgColor.substr(3, 2), 16);
    const b = parseInt(bgColor.substr(5, 2), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 125 ? '#000000' : '#ffffff';
  };
  
  const bgColor = getColor();
  const textColor = getTextColor(bgColor);
  
  return (
    <span 
      style={{
        display: 'inline-block',
        padding: '4px 10px',
        margin: '3px',
        borderRadius: '12px',
        fontSize: '11px',
        fontWeight: '600',
        backgroundColor: bgColor,
        color: textColor,
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        border: `1px solid ${bgColor}20`,
        boxShadow: `0 2px 8px ${bgColor}30`,
        transition: 'all 0.3s ease',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.boxShadow = `0 4px 12px ${bgColor}50`;
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = `0 2px 8px ${bgColor}30`;
      }}
    >
      {tech}
    </span>
  );
};

export default TechStackBadge;