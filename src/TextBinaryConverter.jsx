import React, { useState, useEffect, useCallback } from "react";
import "./TextBinaryConverter.css";

export default function TextBinaryConverter() {
  const [text, setText] = useState("");
  const [binary, setBinary] = useState("");
  const [error, setError] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [conversionHistory, setConversionHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("converter");

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const systemIsDark = mediaQuery.matches;
    setIsDarkMode(systemIsDark);
  
    if (systemIsDark) {
      document.documentElement.classList.add('dark-theme');
    } else {
      document.documentElement.classList.remove('dark-theme');
    }
    
    const handleChange = (e) => {
      setIsDarkMode(e.matches);
      if (e.matches) {
        document.documentElement.classList.add('dark-theme');
      } else {
        document.documentElement.classList.remove('dark-theme');
      }
    };
    
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      const wantsDark = savedTheme === 'dark';
      setIsDarkMode(wantsDark);
      if (wantsDark) {
        document.documentElement.classList.add('dark-theme');
      } else {
        document.documentElement.classList.remove('dark-theme');
      }
    }
  }, []);

  const byteToBinary = (b) => ("00000000" + (b & 0xff).toString(2)).slice(-8);

  const textToBinary = useCallback((input) => {
    setError("");
    const encoder = new TextEncoder(); 
    const bytes = encoder.encode(input);
    return Array.from(bytes).map(byteToBinary).join(" ");
  }, []);

  const binaryToText = useCallback((input) => {
    setError("");
    const tokens = input.trim().split(/\s+/).filter(Boolean);
    for (let t of tokens) {
      if (!/^[01]{8}$/.test(t)) {
        throw new Error("Each part must be an 8-bit binary value.");
      }
    }
    const bytes = new Uint8Array(tokens.map((t) => parseInt(t, 2)));
    const decoder = new TextDecoder("utf-8");
    return decoder.decode(bytes);
  }, []);

  const handleTextConvert = async () => {
    if (!text.trim()) return;
    
    setIsConverting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 100));
      const bin = textToBinary(text);
      setBinary(bin);
      addToHistory(text, bin, "text-to-binary");
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setIsConverting(false);
    }
  };

  const handleBinaryConvert = async () => {
    if (!binary.trim()) return;
    
    setIsConverting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 100));
      const txt = binaryToText(binary);
      setText(txt);
      addToHistory(txt, binary, "binary-to-text");
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setIsConverting(false);
    }
  };

  const addToHistory = (textData, binaryData, type) => {
    const historyItem = {
      id: Date.now(),
      timestamp: new Date().toLocaleTimeString(),
      text: textData,
      binary: binaryData,
      type: type,
      textLength: textData.length,
      binaryLength: binaryData.split(/\s+/).filter(Boolean).length
    };
    
    setConversionHistory(prev => [historyItem, ...prev.slice(0, 9)]);
  };

  const copyToClipboard = async (content, type) => {
    try {
      await navigator.clipboard.writeText(content);
      setError(`${type} copied to clipboard!`);
      setTimeout(() => setError(""), 2000);
    } catch (e) {
      setError("Copy to clipboard failed: " + e.message);
    }
  };

  const fillExample = () => {
    const example = "مرحبا , Hello 👋 Welcome to Binary Converter!";
    setText(example);
    setBinary("");
    setError("");
  };

  const clearAll = () => {
    setText("");
    setBinary("");
    setError("");
  };

  const swapConversion = () => {
    if (text && !binary) {
      handleTextConvert();
    } else if (binary && !text) {
      handleBinaryConvert();
    } else if (text && binary) {
      const tempText = text;
      const tempBinary = binary;
      setText(tempBinary);
      setBinary(tempText);
    }
  };

  const loadFromHistory = (item) => {
    setText(item.text);
    setBinary(item.binary);
    setActiveTab("converter");
  };

  const formatBinary = (binaryStr) => {
    return binaryStr.replace(/([01]{8})/g, '$1 ').trim();
  };

  return (
    <div className="converter-container">
      <header className="converter-header">
        <div className="header-content">
          <div className="header-title">
            <h1>
              <span className="logo">🔤↔💻</span>
              Text ↔ Binary Converter
              <span className="badge badge-primary">UTF-8</span>
            </h1>
            <p className="subtitle">Real-time conversion with advanced features</p>
          </div>
          
          <div className="header-actions">
            <button 
              onClick={toggleDarkMode} 
              className={`btn btn-icon ${isDarkMode ? 'btn-primary' : 'btn-secondary'}`}
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        <nav className="converter-nav">
          <button 
            className={`nav-tab ${activeTab === 'converter' ? 'active' : ''}`}
            onClick={() => setActiveTab('converter')}
          >
            🔄 Converter
          </button>
          <button 
            className={`nav-tab ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            📊 History
            {conversionHistory.length > 0 && (
              <span className="tab-badge">{conversionHistory.length}</span>
            )}
          </button>
          <button 
            className={`nav-tab ${activeTab === 'info' ? 'active' : ''}`}
            onClick={() => setActiveTab('info')}
          >
            ℹ️ Info
          </button>
        </nav>
      </header>

      <main className="converter-main">
        {activeTab === 'converter' && (
          <div className="converter-grid">
            <div className="converter-card">
              <div className="converter-card-header">
                <label htmlFor="text-input">
                  📝 Text Input
                  <span className="status-indicator status-success">
                    {text.length} chars
                  </span>
                </label>
                <div className="card-actions">
                  <button 
                    onClick={() => copyToClipboard(text, 'Text')}
                    className="btn btn-icon btn-secondary"
                    disabled={!text}
                    title="Copy text"
                  >
                    📋
                  </button>
                  <button 
                    onClick={() => setText('')}
                    className="btn btn-icon btn-error"
                    disabled={!text}
                    title="Clear text"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              
              <div className="textarea-wrapper">
                <textarea
                  id="text-input"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Enter your text here (e.g., مرحبا Hello 👋)..."
                  className="text-input"
                  rows="6"
                ></textarea>
                <div className="textarea-footer">
                  <span className="char-counter">
                    {text.length} characters • {new Blob([text]).size} bytes
                  </span>
                </div>
              </div>

              <div className="btn-group">
                <button 
                  onClick={handleTextConvert} 
                  className="btn btn-primary"
                  disabled={!text.trim() || isConverting}
                >
                  {isConverting ? (
                    <>⏳ Converting...</>
                  ) : (
                    <>Text to Binary</>
                  )}
                </button>
                <button 
                  onClick={fillExample} 
                  className="btn btn-success"
                >
                  Load Example
                </button>
              </div>
            </div>

            <div className="converter-center">
              <button 
                className="converter-swap-btn"
                onClick={swapConversion}
                title="Swap conversion"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 7l4-4 4 4M8 17l4 4 4-4M16 3v18M8 21v-18"/>
                </svg>
              </button>
              <div className="converter-stats">
                <div className="stat">
                  <span className="stat-value">{text.length}</span>
                  <span className="stat-label">Chars</span>
                </div>
                <div className="stat">
                  <span className="stat-value">
                    {binary.split(/\s+/).filter(Boolean).length}
                  </span>
                  <span className="stat-label">Bytes</span>
                </div>
              </div>
            </div>

            <div className="converter-card">
              <div className="converter-card-header">
                <label htmlFor="binary-input">
                  💻 Binary Input
                  <span className="status-indicator status-primary">
                    {binary.split(/\s+/).filter(Boolean).length} bytes
                  </span>
                </label>
                <div className="card-actions">
                  <button 
                    onClick={() => copyToClipboard(binary, 'Binary')}
                    className="btn btn-icon btn-secondary"
                    disabled={!binary}
                    title="Copy binary"
                  >
                    📋
                  </button>
                  <button 
                    onClick={() => setBinary('')}
                    className="btn btn-icon btn-error"
                    disabled={!binary}
                    title="Clear binary"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              
              <div className="textarea-wrapper">
                <textarea
                  id="binary-input"
                  value={binary}
                  onChange={(e) => setBinary(e.target.value)}
                  placeholder="Paste binary here (e.g., 01101000 01100101 01101100 01101100 01101111)..."
                  className="binary-input font-mono"
                  rows="6"
                ></textarea>
                <div className="textarea-footer">
                  <span className="char-counter">
                    {binary.split(/\s+/).filter(Boolean).length} bytes • {binary.length} bits
                  </span>
                </div>
              </div>

              <div className="btn-group">
                <button 
                  onClick={handleBinaryConvert} 
                  className="btn btn-primary"
                  disabled={!binary.trim() || isConverting}
                >
                  {isConverting ? (
                    <>⏳ Converting...</>
                  ) : (
                    <>Binary to Text</>
                  )}
                </button>
                <button 
                  onClick={() => setBinary(formatBinary(binary))}
                  className="btn btn-warning"
                  disabled={!binary}
                >
                  Format Binary
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="history-tab">
            <div className="tab-header">
              <h3>Conversion History</h3>
              <button 
                onClick={() => setConversionHistory([])}
                className="btn btn-error btn-sm"
                disabled={conversionHistory.length === 0}
              >
                Clear History
              </button>
            </div>
            
            {conversionHistory.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📊</div>
                <h4>No conversion history yet</h4>
                <p>Your conversions will appear here</p>
              </div>
            ) : (
              <div className="history-list">
                {conversionHistory.map((item) => (
                  <div key={item.id} className="history-item">
                    <div className="history-item-header">
                      <span className="history-type">
                        {item.type === 'text-to-binary' ? '🔤→💻' : '💻→🔤'}
                      </span>
                      <span className="history-time">{item.timestamp}</span>
                      <span className="history-stats">
                        {item.textLength} chars • {item.binaryLength} bytes
                      </span>
                    </div>
                    <div className="history-content">
                      <div className="history-text">
                        <strong>Text:</strong> {item.text.slice(0, 50)}{item.text.length > 50 ? '...' : ''}
                      </div>
                      <div className="history-binary font-mono">
                        <strong>Binary:</strong> {item.binary.slice(0, 60)}{item.binary.length > 60 ? '...' : ''}
                      </div>
                    </div>
                    <div className="history-actions">
                      <button 
                        onClick={() => loadFromHistory(item)}
                        className="btn btn-secondary btn-sm"
                      >
                        Load
                      </button>
                      <button 
                        onClick={() => copyToClipboard(item.text, 'Text')}
                        className="btn btn-secondary btn-sm"
                      >
                        Copy Text
                      </button>
                      <button 
                        onClick={() => copyToClipboard(item.binary, 'Binary')}
                        className="btn btn-secondary btn-sm"
                      >
                        Copy Binary
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'info' && (
          <div className="info-tab">
            <div className="info-grid">
              <div className="info-card">
                <h4>🎯 How It Works</h4>
                <ul>
                  <li>Text is encoded using UTF-8 encoding standard</li>
                  <li>Each character is converted to 1-4 bytes</li>
                  <li>Each byte is represented as 8-bit binary</li>
                  <li>Supports all Unicode characters including emojis</li>
                </ul>
              </div>
              
              <div className="info-card">
                <h4>⚡ Features</h4>
                <ul>
                  <li>Real-time conversion</li>
                  <li>Conversion history</li>
                  <li>Dark/Light mode</li>
                  <li>Copy to clipboard</li>
                  <li>Binary formatting</li>
                  <li>Responsive design</li>
                </ul>
              </div>
              
              <div className="info-card">
                <h4>📖 Usage Tips</h4>
                <ul>
                  <li>Binary input must be 8-bit groups separated by spaces</li>
                  <li>Use the format button to organize binary data</li>
                  <li>History stores your last 10 conversions</li>
                  <li>Works with any language and emojis</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </main>
      <footer className="converter-footer">
        {error && (
          <div className="error-box">
            <strong>⚠️ {error}</strong>
          </div>
        )}
        
        <div className="footer-status">
          {isConverting ? (
            <div className="status-indicator status-warning">
              ⏳ Converting...
            </div>
          ) : text && binary && !error ? (
            <div className="status-indicator status-success">
              ✅ Conversion Successful
            </div>
          ) : error ? (
            <div className="status-indicator status-error">
              ❌ Conversion Error
            </div>
          ) : (
            <div className="status-indicator status-info">
              ⚡ Ready for conversion
            </div>
          )}
          
          <button 
            onClick={clearAll}
            className="btn btn-error btn-sm"
            disabled={!text && !binary}
          >
            Clear All
          </button>
        </div>
      </footer>
    </div>
  );
}