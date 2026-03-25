import { useState, useEffect, useMemo } from 'react';
import { Search, Filter, TrendingUp, Calendar, Users, Star, RefreshCw, Briefcase } from 'lucide-react';
import { format, parseISO, isValid } from 'date-fns';
import type { EOIRecord } from './eoiData';
import { searchEOIData, occupations } from './eoiData';
import './App.css';

type VisaSubclass = '189' | '190' | '491' | 'All';

function App() {
  const [searchInput, setSearchInput] = useState('');
  const [selectedVisa, setSelectedVisa] = useState<VisaSubclass>('All');
  const [results, setResults] = useState<EOIRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [occupationSuggestions] = useState(occupations);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'stats'>('list');

  useEffect(() => {
    const saved = localStorage.getItem('eoi-favorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  const handleSearch = async () => {
    if (!searchInput.trim()) return;
    
    setLoading(true);
    setSearched(true);
    setShowSuggestions(false);
    
    try {
      const visa = selectedVisa === 'All' ? undefined : selectedVisa;
      const data = await searchEOIData(searchInput, visa);
      setResults(data);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSuggestionClick = (occ: typeof occupations[0]) => {
    setSearchInput(occ.occupationName);
    setShowSuggestions(false);
    setSelectedVisa('All');
    handleSearch();
  };

  const filteredSuggestions = useMemo(() => {
    if (!searchInput.trim()) return [];
    const term = searchInput.toLowerCase();
    return occupationSuggestions.filter(
      occ => 
        occ.occupationName.toLowerCase().includes(term) ||
        occ.anzscoCode.includes(term)
    ).slice(0, 8);
  }, [searchInput, occupationSuggestions]);

  const toggleFavorite = (id: string) => {
    const newFavorites = favorites.includes(id)
      ? favorites.filter(f => f !== id)
      : [...favorites, id];
    setFavorites(newFavorites);
    localStorage.setItem('eoi-favorites', JSON.stringify(newFavorites));
  };

  // 统计信息
  const stats = useMemo(() => {
    const visaStats = {
      '189': { count: 0, minPoints: 100, maxPoints: 0, totalInvites: 0 },
      '190': { count: 0, minPoints: 100, maxPoints: 0, totalInvites: 0 },
      '491': { count: 0, minPoints: 100, maxPoints: 0, totalInvites: 0 },
    };
    
    results.forEach(r => {
      const stat = visaStats[r.visaSubclass];
      stat.count++;
      stat.minPoints = Math.min(stat.minPoints, r.pointsRequired);
      stat.maxPoints = Math.max(stat.maxPoints, r.pointsRequired);
      stat.totalInvites += r.invitationsIssued;
    });
    
    return visaStats;
  }, [results]);

  const formatDate = (dateStr: string) => {
    const date = parseISO(dateStr);
    return isValid(date) ? format(date, 'yyyy-MM-dd') : dateStr;
  };

  const getVisaColor = (visa: string) => {
    switch(visa) {
      case '189': return { bg: '#e6f4ea', color: '#137333', label: '独立技术移民' };
      case '190': return { bg: '#e8f0fe', color: '#1967d2', label: '州担保' };
      case '491': return { bg: '#fce8e6', color: '#c5221f', label: '偏远地区' };
      default: return { bg: '#f1f3f4', color: '#5f6368', label: '全部' };
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo-section">
            <h1>🎯 EOI Query</h1>
            <p>澳洲技术移民EOI邀请数据查询</p>
          </div>
          <div className="header-actions">
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <Filter size={16} /> 列表
            </button>
            <button 
              className={`view-btn ${viewMode === 'stats' ? 'active' : ''}`}
              onClick={() => setViewMode('stats')}
            >
              <TrendingUp size={16} /> 统计
            </button>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="search-section">
          <div className="search-box">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="输入职业名称或ANZSCO代码（如：Software Engineer, 221111）"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onKeyPress={handleKeyPress}
            />
            {showSuggestions && filteredSuggestions.length > 0 && (
              <div className="suggestions">
                {filteredSuggestions.map((occ, idx) => (
                  <div 
                    key={idx} 
                    className="suggestion-item"
                    onClick={() => handleSuggestionClick(occ)}
                  >
                    <Briefcase size={14} />
                    <span className="occ-name">{occ.occupationName}</span>
                    <span className="occ-code">{occ.anzscoCode}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="filter-row">
            <div className="visa-filters">
              {(['All', '189', '190', '491'] as VisaSubclass[]).map(visa => (
                <button
                  key={visa}
                  className={`visa-btn ${selectedVisa === visa ? 'active' : ''}`}
                  onClick={() => setSelectedVisa(visa)}
                >
                  {visa === 'All' ? '全部' : `Subclass ${visa}`}
                </button>
              ))}
            </div>
            <button className="search-btn" onClick={handleSearch} disabled={loading}>
              {loading ? <RefreshCw size={18} className="spinning" /> : <Search size={18} />}
              查询
            </button>
          </div>
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>正在查询EOI数据...</p>
          </div>
        )}

        {!loading && searched && results.length === 0 && (
          <div className="empty">
            <p>未找到匹配的职业数据</p>
            <p className="hint">请尝试输入其他职业名称或ANZSCO代码</p>
          </div>
        )}

        {!loading && results.length > 0 && viewMode === 'list' && (
          <div className="results-section">
            <div className="results-header">
              <h2>查询结果 ({results.length}条)</h2>
            </div>
            <div className="results-table">
              <table>
                <thead>
                  <tr>
                    <th>职业</th>
                    <th>ANZSCO</th>
                    <th>签证</th>
                    <th>获邀分数</th>
                    <th>邀请数</th>
                    <th>邀请日期</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {results.map(record => {
                    const visaStyle = getVisaColor(record.visaSubclass);
                    return (
                      <tr key={record.id}>
                        <td className="occupation-cell">
                          <strong>{record.occupationName}</strong>
                        </td>
                        <td><code>{record.anzscoCode}</code></td>
                        <td>
                          <span 
                            className="visa-badge"
                            style={{ background: visaStyle.bg, color: visaStyle.color }}
                          >
                            {record.visaSubclass}
                          </span>
                        </td>
                        <td className="points-cell">
                          <span className="points">{record.pointsRequired}</span>
                        </td>
                        <td className="invites-cell">
                          <Users size={14} />
                          {record.invitationsIssued.toLocaleString()}
                        </td>
                        <td className="date-cell">
                          <Calendar size={14} />
                          {formatDate(record.invitationDate)}
                        </td>
                        <td>
                          <button 
                            className={`fav-btn ${favorites.includes(record.id) ? 'active' : ''}`}
                            onClick={() => toggleFavorite(record.id)}
                          >
                            <Star size={16} fill={favorites.includes(record.id) ? "#f6ad55" : "none"} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {!loading && results.length > 0 && viewMode === 'stats' && (
          <div className="stats-section">
            <h2>📊 数据统计</h2>
            <div className="stats-grid">
              {Object.entries(stats).map(([visa, stat]) => (
                <div key={visa} className="stat-card">
                  <h3>Subclass {visa}</h3>
                  <div className="stat-items">
                    <div className="stat-item">
                      <span className="stat-label">记录数</span>
                      <span className="stat-value">{stat.count}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">最低分数</span>
                      <span className="stat-value">{stat.minPoints}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">最高分数</span>
                      <span className="stat-value">{stat.maxPoints}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">总邀请数</span>
                      <span className="stat-value">{stat.totalInvites.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>数据来源: SkillSelect EOI System (api.dynamic.reports.employment.gov.au)</p>
        <p>数据仅供参考，请以澳洲移民局官方信息为准</p>
      </footer>
    </div>
  );
}

export default App;
