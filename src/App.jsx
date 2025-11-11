import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [selectedColor, setSelectedColor] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const colorFamilies = [
    {
      id: 1,
      name: 'Brancos e Neutros',
      colors: [
        { id: 101, name: 'Branco Neve', code: '#FFFFFF', hex: 'FFFFFF', rgb: '255,255,255', category: 'Branco' },
        { id: 102, name: 'Branco Gelo', code: '#F5F5F5', hex: 'F5F5F5', rgb: '245,245,245', category: 'Branco' },
        { id: 103, name: 'Bege Claro', code: '#F5E6D3', hex: 'F5E6D3', rgb: '245,230,211', category: 'Neutro' },
        { id: 104, name: 'Cinza Pérola', code: '#E8E8E8', hex: 'E8E8E8', rgb: '232,232,232', category: 'Neutro' }
      ]
    },
    {
      id: 2,
      name: 'Azuis',
      colors: [
        { id: 201, name: 'Azul Celeste', code: '#87CEEB', hex: '87CEEB', rgb: '135,206,235', category: 'Azul Claro' },
        { id: 202, name: 'Azul Marinho', code: '#000080', hex: '000080', rgb: '0,0,128', category: 'Azul Escuro' },
        { id: 203, name: 'Azul Turquesa', code: '#40E0D0', hex: '40E0D0', rgb: '64,224,208', category: 'Azul Médio' },
        { id: 204, name: 'Azul Royal', code: '#4169E1', hex: '4169E1', rgb: '65,105,225', category: 'Azul Vibrante' }
      ]
    },
    {
      id: 3,
      name: 'Verdes',
      colors: [
        { id: 301, name: 'Verde Esmeralda', code: '#50C878', hex: '50C878', rgb: '80,200,120', category: 'Verde Médio' },
        { id: 302, name: 'Verde Floresta', code: '#228B22', hex: '228B22', rgb: '34,139,34', category: 'Verde Escuro' },
        { id: 303, name: 'Verde Menta', code: '#98FB98', hex: '98FB98', rgb: '152,251,152', category: 'Verde Claro' },
        { id: 304, name: 'Verde Oliva', code: '#808000', hex: '808000', rgb: '128,128,0', category: 'Verde Neutro' }
      ]
    },
    {
      id: 4,
      name: 'Vermelhos e Rosas',
      colors: [
        { id: 401, name: 'Vermelho Ferrari', code: '#FF2800', hex: 'FF2800', rgb: '255,40,0', category: 'Vermelho Vibrante' },
        { id: 402, name: 'Vermelho Vinho', code: '#722F37', hex: '722F37', rgb: '114,47,55', category: 'Vermelho Escuro' },
        { id: 403, name: 'Rosa Choque', code: '#FF69B4', hex: 'FF69B4', rgb: '255,105,180', category: 'Rosa' },
        { id: 404, name: 'Rosa Bebê', code: '#F4C2C2', hex: 'F4C2C2', rgb: '244,194,194', category: 'Rosa Claro' }
      ]
    },
    {
      id: 5,
      name: 'Terrosos e Marrons',
      colors: [
        { id: 501, name: 'Marrom Chocolate', code: '#7B3F00', hex: '7B3F00', rgb: '123,63,0', category: 'Marrom Escuro' },
        { id: 502, name: 'Bege Areia', code: '#F4A460', hex: 'F4A460', rgb: '244,164,96', category: 'Terroso Claro' },
        { id: 503, name: 'Terracota', code: '#E2725B', hex: 'E2725B', rgb: '226,114,91', category: 'Terroso Médio' },
        { id: 504, name: 'Caramelo', code: '#AF6E4D', hex: 'AF6E4D', rgb: '175,110,77', category: 'Marrom Claro' }
      ]
    },
    {
      id: 6,
      name: 'Cinzas e Pretos',
      colors: [
        { id: 601, name: 'Preto Absoluto', code: '#000000', hex: '000000', rgb: '0,0,0', category: 'Preto' },
        { id: 602, name: 'Cinza Chumbo', code: '#2F4F4F', hex: '2F4F4F', rgb: '47,79,79', category: 'Cinza Escuro' },
        { id: 603, name: 'Cinza Médio', code: '#808080', hex: '808080', rgb: '128,128,128', category: 'Cinza Médio' },
        { id: 604, name: 'Grafite', code: '#464646', hex: '464646', rgb: '70,70,70', category: 'Cinza Escuro' }
      ]
    }
  ];

  const handleColorSelect = (color) => {
    setSelectedColor(color);
  };

  const handleCloseModal = () => {
    setSelectedColor(null);
  };

  const handleSaveColor = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const projectData = {
      projectName: formData.get('projectName'),
      room: formData.get('room'),
      notes: formData.get('notes')
    };

    if (projectData.projectName) {
      alert(`Cor salva no projeto!\n\nProjeto: ${projectData.projectName}\nAmbiente: ${projectData.room}\nCor: ${selectedColor.name}\n\nSua paleta foi salva com sucesso!`);
      handleCloseModal();
    }
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  // Filtrar cores baseado no termo de busca
  const filteredFamilies = colorFamilies.map(family => ({
    ...family,
    colors: family.colors.filter(color => 
      color.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      color.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      color.hex.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(family => family.colors.length > 0);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <h1 className="logo">PaintLab</h1>
            <button 
              className="mobile-menu-button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
              <button onClick={() => scrollToSection('home')}>Início</button>
              <button onClick={() => scrollToSection('colors')}>Cores</button>
              <button onClick={() => scrollToSection('tools')}>Ferramentas</button>
              <button onClick={() => scrollToSection('contact')}>Contato</button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Sistema de Consulta de Cores</h1>
            <p>Encontre a paleta perfeita para seu projeto com nossa coleção de cores profissionais</p>
            <div className="hero-buttons">
              <button 
                className="cta-button primary"
                onClick={() => scrollToSection('colors')}
              >
                Explorar Cores
              </button>
              <button className="cta-button secondary">
                Guia de Cores
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Colors Section */}
      <section id="colors" className="colors-section">
        <div className="container">
          <div className="section-header">
            <h2>Nossa Paleta de Cores</h2>
            <p>Explore famílias de cores profissionais para seu projeto</p>
            
            {/* Barra de busca */}
            <div className="search-container">
              <input
                type="text"
                placeholder="Buscar por nome, categoria ou código HEX..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          <div className="colors-grid">
            {filteredFamilies.map(family => (
              <div key={family.id} className="color-family">
                <h3 className="family-title">{family.name}</h3>
                <div className="colors-list">
                  {family.colors.map(color => (
                    <div 
                      key={color.id} 
                      className="color-card"
                      onClick={() => handleColorSelect(color)}
                    >
                      <div 
                        className="color-swatch" 
                        style={{ backgroundColor: color.code }}
                      ></div>
                      <div className="color-info">
                        <h4>{color.name}</h4>
                        <span className="color-category">{color.category}</span>
                        <div className="color-codes">
                          <span>HEX: {color.hex}</span>
                          <span>RGB: {color.rgb}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools" className="tools-section">
        <div className="container">
          <div className="section-header">
            <h2>Ferramentas</h2>
            <p>Recursos para ajudar na escolha das cores</p>
          </div>
          <div className="tools-grid">
            <div className="tool-card">
              <div className="tool-icon">🎨</div>
              <h3>Combinação de Cores</h3>
              <p>Veja sugestões de combinações harmoniosas</p>
            </div>
            <div className="tool-card">
              <div className="tool-icon">📐</div>
              <h3>Calculadora de Tinta</h3>
              <p>Calcule a quantidade necessária para seu projeto</p>
            </div>
            <div className="tool-card">
              <div className="tool-icon">💡</div>
              <h3>Inspirações</h3>
              <p>Galeria de projetos realizados</p>
            </div>
            <div className="tool-card">
              <div className="tool-icon">📱</div>
              <h3>App Mobile</h3>
              <p>Visualize cores em tempo real</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-header">
            <h2>Contato</h2>
            <p>Fale com nossos especialistas em cores</p>
          </div>
          <div className="contact-info">
            <div className="contact-item">
              <strong>Telefone:</strong>
              <span>(11) 9999-9999</span>
            </div>
            <div className="contact-item">
              <strong>Email:</strong>
              <span>cores@colorpalette.com</span>
            </div>
            <div className="contact-item">
              <strong>Horário:</strong>
              <span>Seg - Sex: 8h às 18h | Sáb: 8h às 12h</span>
            </div>
          </div>
        </div>
      </section>

      {/* Color Detail Modal */}
      {selectedColor && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedColor.name}</h2>
              <button className="close-button" onClick={handleCloseModal}>
                ×
              </button>
            </div>
            
            <div className="color-detail">
              <div 
                className="detail-swatch" 
                style={{ backgroundColor: selectedColor.code }}
              ></div>
              
              <div className="color-specs">
                <div className="spec-item">
                  <strong>Categoria:</strong>
                  <span>{selectedColor.category}</span>
                </div>
                <div className="spec-item">
                  <strong>HEX:</strong>
                  <span>#{selectedColor.hex}</span>
                </div>
                <div className="spec-item">
                  <strong>RGB:</strong>
                  <span>{selectedColor.rgb}</span>
                </div>
                <div className="spec-item">
                  <strong>CMYK:</strong>
                  <span>Em breve</span>
                </div>
              </div>

              <form onSubmit={handleSaveColor} className="color-form">
                <h4>Salvar no Meu Projeto</h4>
                <div className="form-group">
                  <label>Nome do Projeto</label>
                  <input
                    type="text"
                    name="projectName"
                    placeholder="Ex: Sala de Estar"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Ambiente</label>
                  <select name="room">
                    <option value="">Selecione o ambiente</option>
                    <option value="sala">Sala</option>
                    <option value="quarto">Quarto</option>
                    <option value="cozinha">Cozinha</option>
                    <option value="banheiro">Banheiro</option>
                    <option value="escritorio">Escritório</option>
                    <option value="area-externa">Área Externa</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Observações</label>
                  <textarea
                    name="notes"
                    placeholder="Anotações sobre o uso desta cor..."
                    rows="3"
                  ></textarea>
                </div>
                <button type="submit" className="submit-button">
                  Salvar Cor
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 ColorPalette. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;