import React, { useState, useEffect } from 'react';
import { 
   Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  BarChart, Bar, ScatterChart, Scatter, Area, ComposedChart
} from 'recharts';
import { 
  Search, Globe, TrendingUp, MapPin, BarChart3, Target, 
  Activity, Users, Zap, Heart, Sparkles
} from 'lucide-react';

const HappyDataPlatform = () => {
  // State management
  const [activeTab, setActiveTab] = useState('trends');
  const [selectedCountry, setSelectedCountry] = useState('IND');
  const [selectedIndicator, setSelectedIndicator] = useState('NY.GDP.PCAP.CD');
  const [selectedRegion, setSelectedRegion] = useState('South Asia');
  const [selectedYear, setSelectedYear] = useState('2023');
  const [loading, setLoading] = useState(false);
  const [yearRange, setYearRange] = useState({ start: '2018', end: '2023' });
  const [apiData, setApiData] = useState(null);
  const [apiError, setApiError] = useState(null);
  
  // Comparison tab specific states
  const [comparisonCountries, setComparisonCountries] = useState(['IND', 'USA', 'CHN']);
  const [comparisonIndicator, setComparisonIndicator] = useState('NY.GDP.PCAP.CD');
  const [comparisonYear, setComparisonYear] = useState('2022');
  const [comparisonData, setComparisonData] = useState([]);

  // Enhanced mock data with comprehensive information
  const [mockData] = useState({
    countries: [
      { code: 'IND', name: 'India', region: 'South Asia', flag: '🇮🇳', population: 1417173173, happiness: 4.3 },
      { code: 'USA', name: 'United States', region: 'North America', flag: '🇺🇸', population: 331900000, happiness: 7.1 },
      { code: 'CHN', name: 'China', region: 'East Asia & Pacific', flag: '🇨🇳', population: 1439323776, happiness: 5.4 },
      { code: 'DEU', name: 'Germany', region: 'Europe & Central Asia', flag: '🇩🇪', population: 83240000, happiness: 7.0 },
      { code: 'BRA', name: 'Brazil', region: 'Latin America & Caribbean', flag: '🇧🇷', population: 215300000, happiness: 6.4 },
      { code: 'JPN', name: 'Japan', region: 'East Asia & Pacific', flag: '🇯🇵', population: 125800000, happiness: 6.0 },
      { code: 'GBR', name: 'United Kingdom', region: 'Europe & Central Asia', flag: '🇬🇧', population: 67220000, happiness: 7.0 },
      { code: 'FRA', name: 'France', region: 'Europe & Central Asia', flag: '🇫🇷', population: 67750000, happiness: 6.7 }
    ],
    indicators: [
      { code: 'NY.GDP.PCAP.CD', name: 'GDP per capita (current US$)', category: 'Economic', icon: '💰', color: '#10b981' },
      { code: 'SI.POV.DDAY', name: 'Poverty headcount ratio', category: 'Social', icon: '👥', color: '#ef4444' },
      { code: 'SP.DYN.LE00.IN', name: 'Life expectancy at birth', category: 'Health', icon: '❤️', color: '#ec4899' },
      { code: 'SE.ADT.LITR.ZS', name: 'Literacy rate, adult total', category: 'Education', icon: '📚', color: '#3b82f6' }
    ],
    regions: [
      { name: 'South Asia', color: '#ff6b6b', countries: 8 },
      { name: 'North America', color: '#4ecdc4', countries: 3 },
      { name: 'East Asia & Pacific', color: '#45b7d1', countries: 25 },
      { name: 'Europe & Central Asia', color: '#96ceb4', countries: 45 }
    ],
    
    // Enhanced trend data with more variation
    trendData: {
      'IND': {
        'NY.GDP.PCAP.CD': [
          { year: '2018', value: 2010, happiness: 4.0, growth: 2.1 },
          { year: '2019', value: 2100, happiness: 4.1, growth: 4.5 },
          { year: '2020', value: 1900, happiness: 3.8, growth: -9.5 },
          { year: '2021', value: 2100, happiness: 4.0, growth: 10.5 },
          { year: '2022', value: 2400, happiness: 4.2, growth: 14.3 },
          { year: '2023', value: 2600, happiness: 4.3, growth: 8.3 }
        ]
      },
      'USA': {
        'NY.GDP.PCAP.CD': [
          { year: '2018', value: 62823, happiness: 6.9, growth: 2.9 },
          { year: '2019', value: 65281, happiness: 6.9, growth: 3.9 },
          { year: '2020', value: 63544, happiness: 6.8, growth: -2.7 },
          { year: '2021', value: 70249, happiness: 6.9, growth: 10.5 },
          { year: '2022', value: 76329, happiness: 7.0, growth: 8.7 },
          { year: '2023', value: 78421, happiness: 7.1, growth: 2.7 }
        ]
      }
    },
    
    // Enhanced regional happiness data
    regionalHappiness: [
      { region: 'North America', happiness: 7.2, countries: 3, improvement: 0.1, gdp_avg: 55000 },
      { region: 'Europe & Central Asia', happiness: 6.8, countries: 45, improvement: 0.05, gdp_avg: 32000 },
      { region: 'East Asia & Pacific', happiness: 5.9, countries: 29, improvement: 0.2, gdp_avg: 28000 },
      { region: 'South Asia', happiness: 4.3, countries: 8, improvement: 0.2, gdp_avg: 2800 }
    ],
    
    // Enhanced regional indicator data
    regionalIndicatorData: {
      'South Asia': [
        { country: 'India', value: 2600, happiness: 4.3, population: 1417, growth: 8.3, category: 'Large' },
        { country: 'Bangladesh', value: 2800, happiness: 5.0, population: 166, growth: 7.1, category: 'Medium' },
        { country: 'Pakistan', value: 1700, happiness: 4.5, population: 225, growth: 6.2, category: 'Large' },
        { country: 'Sri Lanka', value: 3800, happiness: 4.2, population: 22, growth: -2.4, category: 'Small' }
      ]
    },
    
    // Enhanced India correlations
    indiaCorrelations: [
      {
        indicator: 'GDP per capita',
        code: 'NY.GDP.PCAP.CD',
        correlation: 0.85,
        type: 'positive',
        icon: '💰',
        color: '#10b981',
        description: 'Strong positive correlation between economic growth and happiness',
        data: [
          { year: '2018', indicator: 2010, happiness: 4.0, confidence: 0.92 },
          { year: '2019', indicator: 2100, happiness: 4.1, confidence: 0.94 },
          { year: '2020', indicator: 1900, happiness: 3.8, confidence: 0.88 },
          { year: '2021', indicator: 2100, happiness: 4.0, confidence: 0.91 },
          { year: '2022', indicator: 2400, happiness: 4.2, confidence: 0.95 },
          { year: '2023', indicator: 2600, happiness: 4.3, confidence: 0.96 }
        ]
      }
    ],
     indiaCorrelations: [
      {
        indicator: 'GDP per capita',
        code: 'NY.GDP.PCAP.CD',
        correlation: 0.85,
        type: 'positive',
        icon: '💰',
        color: '#10b981',
        description: 'Strong positive correlation between economic growth and happiness',
        data: [
          { year: '2018', indicator: 2010, happiness: 4.0, confidence: 0.92 },
          { year: '2019', indicator: 2100, happiness: 4.1, confidence: 0.94 },
          { year: '2020', indicator: 1900, happiness: 3.8, confidence: 0.88 },
          { year: '2021', indicator: 2100, happiness: 4.0, confidence: 0.91 },
          { year: '2022', indicator: 2400, happiness: 4.2, confidence: 0.95 },
          { year: '2023', indicator: 2600, happiness: 4.3, confidence: 0.96 }
        ]
      },
      {
        indicator: 'Life Expectancy',
        code: 'SP.DYN.LE00.IN',
        correlation: 0.72,
        type: 'positive',
        icon: '❤️',
        color: '#ec4899',
        description: 'Health improvements correlate with increased happiness',
        data: [
          { year: '2018', indicator: 69.2, happiness: 4.0, confidence: 0.89 },
          { year: '2019', indicator: 69.4, happiness: 4.1, confidence: 0.91 },
          { year: '2020', indicator: 68.8, happiness: 3.8, confidence: 0.85 },
          { year: '2021', indicator: 69.0, happiness: 4.0, confidence: 0.87 },
          { year: '2022', indicator: 69.6, happiness: 4.2, confidence: 0.93 },
          { year: '2023', indicator: 70.1, happiness: 4.3, confidence: 0.95 }
        ]
      },
      {
        indicator: 'Literacy Rate',
        code: 'SE.ADT.LITR.ZS',
        correlation: 0.68,
        type: 'positive',
        icon: '📚',
        color: '#3b82f6',
        description: 'Education levels positively impact overall well-being',
        data: [
          { year: '2018', indicator: 74.4, happiness: 4.0, confidence: 0.86 },
          { year: '2019', indicator: 75.1, happiness: 4.1, confidence: 0.88 },
          { year: '2020', indicator: 75.6, happiness: 3.8, confidence: 0.82 },
          { year: '2021', indicator: 76.2, happiness: 4.0, confidence: 0.84 },
          { year: '2022', indicator: 76.8, happiness: 4.2, confidence: 0.90 },
          { year: '2023', indicator: 77.4, happiness: 4.3, confidence: 0.92 }
        ]
      },
      {
        indicator: 'CO2 Emissions',
        code: 'EN.ATM.CO2E.PC',
        correlation: -0.45,
        type: 'negative',
        icon: '🌍',
        color: '#f59e0b',
        description: 'Environmental degradation negatively impacts happiness',
        data: [
          { year: '2018', indicator: 1.91, happiness: 4.0, confidence: 0.78 },
          { year: '2019', indicator: 1.94, happiness: 4.1, confidence: 0.80 },
          { year: '2020', indicator: 1.89, happiness: 3.8, confidence: 0.75 },
          { year: '2021', indicator: 1.92, happiness: 4.0, confidence: 0.77 },
          { year: '2022', indicator: 1.96, happiness: 4.2, confidence: 0.82 },
          { year: '2023', indicator: 1.98, happiness: 4.3, confidence: 0.84 }
        ]
      }
    ]
  });

  // API call function with error handling
  const fetchWorldBankData = async (country, indicator, startYear, endYear) => {
    try {
      setLoading(true);
      setApiError(null);
      
      const url = `https://api.worldbank.org/v2/country/${country}/indicator/${indicator}?date=${startYear}:${endYear}&format=json&per_page=20`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }
      
      const data = await response.json();
      
      // World Bank API returns an array where the first element is metadata
      if (Array.isArray(data) && data.length > 1) {
        const indicatorData = data[1];
        if (indicatorData && indicatorData.length > 0) {
          return indicatorData.map(item => ({
            year: item.date,
            value: item.value,
            country: item.country?.value || country,
            indicator: item.indicator?.value || indicator
          })).filter(item => item.value !== null).reverse();
        }
      }
      
      return [];
    } catch (error) {
      console.error('API Error:', error);
      setApiError(error.message);
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Fetch comparison data for multiple countries
  const fetchComparisonData = async () => {
    try {
      setLoading(true);
      const promises = comparisonCountries.map(async (countryCode) => {
        const data = await fetchWorldBankData(countryCode, comparisonIndicator, comparisonYear, comparisonYear);
        const country = mockData.countries.find(c => c.code === countryCode);
        
        return {
          country: country?.name || countryCode,
          countryCode,
          flag: country?.flag || '',
          happiness: country?.happiness || 0,
          indicatorValue: data.length > 0 ? data[0].value : null,
          population: country?.population || 0
        };
      });

      const results = await Promise.all(promises);
      setComparisonData(results.filter(item => item.indicatorValue !== null));
    } catch (error) {
      console.error('Comparison fetch error:', error);
      setApiError(error.message);
    }
  };

  // Happiness vs Indicators Tab

  // Effect to fetch comparison data when parameters change
  useEffect(() => {
    if (activeTab === 'comparison') {
      fetchComparisonData();
    }
  }, [comparisonCountries, comparisonIndicator, comparisonYear, activeTab]);

  // Enhanced tab button with better styling
  const TabButton = ({ id, label, icon: Icon, active, onClick }) => (
    <button
      onClick={() => onClick(id)}
      className={`relative flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
        active 
          ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25' 
          : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md border border-gray-200'
      }`}
    >
      <Icon className={`w-5 h-5 mr-2 ${active ? 'text-white' : 'text-gray-500'}`} />
      {label}
      {active && (
        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-white rounded-full"></div>
      )}
    </button>
  );

  // Country Trends Tab
  const CountryTrendsTab = () => {
    const indicator = mockData.indicators.find(i => i.code === selectedIndicator);
    const country = mockData.countries.find(c => c.code === selectedCountry);
    const displayData = mockData.trendData[selectedCountry]?.[selectedIndicator] || [];
    
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Country</label>
            <select 
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            >
              {mockData.countries.map(country => (
                <option key={country.code} value={country.code}>
                  {country.flag} {country.name}
                </option>
              ))}
            </select>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Indicator</label>
            <select 
              value={selectedIndicator}
              onChange={(e) => setSelectedIndicator(e.target.value)}
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            >
              {mockData.indicators.map(indicator => (
                <option key={indicator.code} value={indicator.code}>
                  {indicator.icon} {indicator.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-white to-indigo-50 p-8 rounded-2xl shadow-xl border border-indigo-100">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            {country?.flag} <span className="ml-2">{country?.name}</span>
            <span className="mx-3 text-gray-400">•</span>
            <span className="text-indigo-600">{indicator?.icon} {indicator?.name}</span>
          </h3>
          
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={displayData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="year" stroke="#6b7280" fontSize={12} fontWeight={500} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={indicator?.color || '#3B82F6'}
                  strokeWidth={4}
                  dot={{ fill: indicator?.color || '#3B82F6', strokeWidth: 2, r: 6 }}
                  name={indicator?.name} 
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  // Regional Happiness Tab
  const RegionalHappinessTab = () => {
    return (
      <div className="space-y-8">
        <div className="bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-xl border border-blue-100">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <Globe className="w-7 h-7 mr-3 text-blue-500" />
            Global Happiness Distribution by Region
          </h3>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockData.regionalHappiness}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="region" stroke="#6b7280" />
                <YAxis domain={[0, 8]} stroke="#6b7280" />
                <Tooltip />
                <Bar dataKey="happiness" fill="#3B82F6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  // Regional Snapshot Tab
  const RegionalSnapshotTab = () => {
    const regionData = mockData.regionalIndicatorData[selectedRegion] || [];
    const indicator = mockData.indicators.find(i => i.code === selectedIndicator);
    
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Region</label>
            <select 
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            >
              {mockData.regions.map(region => (
                <option key={region.name} value={region.name}>{region.name}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-white to-emerald-50 p-8 rounded-2xl shadow-xl border border-emerald-100">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <MapPin className="w-7 h-7 mr-3 text-emerald-500" />
            {selectedRegion} - Regional Data
          </h3>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="country" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Bar dataKey="value" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

//happiness vs indicators
const HappinessIndicatorsTab = () => {
  const [selectedIndicators, setSelectedIndicators] = useState(['NY.GDP.PCAP.CD', 'SP.DYN.LE00.IN']);
  const [correlationData, setCorrelationData] = useState([]);

  useEffect(() => {
    // Create correlation data for selected indicators
    const data = mockData.countries.map(country => {
      const dataPoint = { 
        country: country.name, 
        code: country.code,
        flag: country.flag,
        happiness: country.happiness,
        region: country.region
      };
      
      // Add mock values for selected indicators
      selectedIndicators.forEach(indicatorCode => {
        const indicator = mockData.indicators.find(i => i.code === indicatorCode);
        if (indicator) {
          // Mock correlation values based on country
          let value;
          switch(indicatorCode) {
            case 'NY.GDP.PCAP.CD':
              value = country.code === 'USA' ? 76329 : 
                     country.code === 'DEU' ? 48259 :
                     country.code === 'CHN' ? 12556 :
                     country.code === 'JPN' ? 39285 :
                     country.code === 'GBR' ? 45225 :
                     country.code === 'FRA' ? 40493 :
                     country.code === 'BRA' ? 8917 : 2600;
              break;
            case 'SP.DYN.LE00.IN':
              value = country.code === 'USA' ? 78.9 : 
                     country.code === 'DEU' ? 81.3 :
                     country.code === 'CHN' ? 78.2 :
                     country.code === 'JPN' ? 84.6 :
                     country.code === 'GBR' ? 81.2 :
                     country.code === 'FRA' ? 82.7 :
                     country.code === 'BRA' ? 75.9 : 69.7;
              break;
            case 'SE.ADT.LITR.ZS':
              value = country.code === 'USA' ? 99 : 
                     country.code === 'DEU' ? 99 :
                     country.code === 'CHN' ? 96.8 :
                     country.code === 'JPN' ? 99 :
                     country.code === 'GBR' ? 99 :
                     country.code === 'FRA' ? 99 :
                     country.code === 'BRA' ? 93.2 : 74.4;
              break;
            default:
              value = Math.random() * 100;
          }
          dataPoint[indicatorCode] = value;
        }
      });
      
      return dataPoint;
    });
    
    setCorrelationData(data);
  }, [selectedIndicators]);

  const toggleIndicator = (indicatorCode) => {
    if (selectedIndicators.includes(indicatorCode)) {
      if (selectedIndicators.length > 1) {
        setSelectedIndicators(selectedIndicators.filter(code => code !== indicatorCode));
      }
    } else {
      if (selectedIndicators.length < 3) {
        setSelectedIndicators([...selectedIndicators, indicatorCode]);
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Indicator Selection */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
        <h4 className="text-lg font-semibold text-gray-800 mb-4">
          Select Indicators to Compare with Happiness ({selectedIndicators.length}/3)
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {mockData.indicators.map(indicator => (
            <button
              key={indicator.code}
              onClick={() => toggleIndicator(indicator.code)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                selectedIndicators.includes(indicator.code)
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-800'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center">
                <span className="text-xl mr-3">{indicator.icon}</span>
                <div>
                  <div className="font-medium text-sm">{indicator.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{indicator.category}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Correlation Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {selectedIndicators.map(indicatorCode => {
          const indicator = mockData.indicators.find(i => i.code === indicatorCode);
          return (
            <div key={indicatorCode} className="bg-gradient-to-br from-white to-purple-50 p-8 rounded-2xl shadow-xl border border-purple-100">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="text-2xl mr-3">{indicator?.icon}</span>
                Happiness vs {indicator?.name}
              </h3>
              
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart data={correlationData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey={indicatorCode} 
                      name={indicator?.name} 
                      stroke="#6b7280" 
                      fontSize={11}
                    />
                    <YAxis 
                      dataKey="happiness" 
                      name="Happiness Score" 
                      domain={[0, 8]}
                      stroke="#6b7280" 
                      fontSize={11}
                    />
                    <Tooltip 
                      cursor={{ strokeDasharray: '3 3' }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-white p-4 rounded-lg shadow-lg border">
                              <p className="font-semibold flex items-center">
                                {data.flag} {data.country}
                              </p>
                              <p className="text-sm text-gray-600">Region: {data.region}</p>
                              <p className="text-sm">
                                <span className="font-medium">Happiness:</span> {data.happiness}
                              </p>
                              <p className="text-sm">
                                <span className="font-medium">{indicator?.name}:</span> {data[indicatorCode]}
                              </p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Scatter 
                      dataKey="happiness" 
                      fill={indicator?.color || '#8b5cf6'} 
                      fillOpacity={0.7}
                      strokeWidth={2}
                      stroke={indicator?.color || '#8b5cf6'}
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Statistics */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
        <h4 className="text-lg font-semibold text-gray-800 mb-4">Quick Insights</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <div className="text-2xl font-bold text-green-700">0.85</div>
            <div className="text-sm text-green-600">Avg. GDP-Happiness Correlation</div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="text-2xl font-bold text-blue-700">0.72</div>
            <div className="text-sm text-blue-600">Avg. Life Expectancy Correlation</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
            <div className="text-2xl font-bold text-purple-700">0.68</div>
            <div className="text-sm text-purple-600">Avg. Education Correlation</div>
          </div>
        </div>
      </div>
    </div>
  );
};


  // India Dashboard
const IndiaDashboard = () => {
  // Define missing state variables
  const [yearRange, setYearRange] = useState({ start: '2018', end: '2023' });
  
  // Define mock data that was referenced but missing


  const filteredData = mockData.indiaCorrelations.map(correlation => ({
    ...correlation,
    data: correlation.data.filter(d => 
      parseInt(d.year) >= parseInt(yearRange.start) && 
      parseInt(d.year) <= parseInt(yearRange.end)
    )
  }));

  return (
    <div className="space-y-8 p-6 bg-gray-50 min-h-screen">
      {/* Hero section */}
     {/* Light card with left accent — no gradients */}
{/* Light card with gradient accent */}
{/* Gradient card with colorful accents */}
<div className="relative overflow-hidden bg-gradient-to-br from-white via-pink-50 to-orange-50 text-slate-800 p-6 rounded-2xl shadow-xl border">
  <div className="flex">
    {/* gradient accent bar */}
    <div className="w-1 rounded-l-2xl bg-gradient-to-b from-pink-500 via-red-500 to-orange-500 mr-4" />

    <div className="flex-1">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center">
            <span className="text-xl mr-2">🇮🇳</span>
            India Development Dashboard
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Comprehensive analysis of key indicators correlated with happiness in India
          </p>

          <div className="flex items-center space-x-6 text-sm mt-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-gradient-to-tr from-pink-500 to-orange-400 text-white shadow-md">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-slate-700">
                Population: <span className="font-semibold">1.41B</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-gradient-to-tr from-green-500 to-emerald-400 text-white shadow-md">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span className="text-slate-700">
                GDP Growth: <span className="font-semibold">8.3%</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 text-white shadow-md">
                <Heart className="w-5 h-5" />
              </div>
              <span className="text-slate-700">
                Happiness: <span className="font-semibold">4.3/8</span>
              </span>
            </div>
          </div>
        </div>

        <div className="text-right">
          {/* gradient score */}
          <div className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 bg-clip-text text-transparent drop-shadow-sm">
            4.3
          </div>
          <div className="text-sm text-slate-600">Happiness Score</div>
          <div className="text-xs mt-1 text-slate-500">
            World Rank: <span className="font-medium">126/146</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>



      {/* Year range filter */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Analysis Period</label>
            <div className="flex items-center space-x-4">
              <select 
                value={yearRange.start}
                onChange={(e) => setYearRange({...yearRange, start: e.target.value})}
                className="p-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500"
              >
                <option value="2018">2018</option>
                <option value="2019">2019</option>
                <option value="2020">2020</option>
                <option value="2021">2021</option>
              </select>
              <span className="text-gray-500 font-medium">to</span>
              <select 
                value={yearRange.end}
                onChange={(e) => setYearRange({...yearRange, end: e.target.value})}
                className="p-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500"
              >
                <option value="2021">2021</option>
                <option value="2022">2022</option>
                <option value="2023">2023</option>
              </select>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-indigo-600">{parseInt(yearRange.end) - parseInt(yearRange.start) + 1}</div>
            <div className="text-sm text-gray-600">Years Selected</div>
          </div>
        </div>
      </div>

      {/* Key indicators grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredData.map((correlation, index) => (
          <div key={index} className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-800 flex items-center">
                  <span className="text-2xl mr-3">{correlation.icon}</span>
                  {correlation.indicator}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{correlation.description}</p>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${
                  correlation.type === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {correlation.correlation > 0 ? '+' : ''}{correlation.correlation}
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  correlation.type === 'positive' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {correlation.type === 'positive' ? 'Positive' : 'Negative'}
                </span>
              </div>
            </div>
            
           <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={correlation.data}>
                  <defs>
                    <linearGradient id={`gradient-${index}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={correlation.color} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={correlation.color} stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="year" stroke="#64748b" fontSize={11} />
                  <YAxis yAxisId="left" stroke="#64748b" fontSize={11} />
                  <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={11} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: 'none',
                      borderRadius: '12px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Legend />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="indicator"
                    stroke={correlation.color}
                    fill={`url(#gradient-${index})`}
                    strokeWidth={3}
                    name={correlation.indicator}
                    fillOpacity={1}
                  />
                  <Line 
                    yAxisId="right" 
                    type="monotone" 
                    dataKey="happiness" 
                    stroke="#ef4444" 
                    strokeWidth={3}
                    dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                    name="Happiness Score" 
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-xl">
                <div className="text-lg font-bold" style={{color: correlation.color}}>
                  {correlation.data[correlation.data.length-1]?.indicator}
                </div>
                <div className="text-xs text-gray-600">Latest Value</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-xl">
                <div className="text-lg font-bold text-red-500">
                  {correlation.data[correlation.data.length-1]?.happiness}
                </div>
                <div className="text-xs text-gray-600">Happiness</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-xl">
                <div className="text-lg font-bold text-blue-500">
                  {Math.round(correlation.data[correlation.data.length-1]?.confidence * 100)}%
                </div>
                <div className="text-xs text-gray-600">Confidence</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Key insights */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl border-2 border-amber-100">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <Zap className="w-7 h-7 mr-3 text-amber-500" />
          Key Insights & Policy Recommendations
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">💡 Key Findings</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-sm text-gray-700">
                  <strong>Economic Growth Impact:</strong> GDP per capita shows strongest correlation (0.85) with happiness, suggesting economic development remains crucial.
                </p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-sm text-gray-700">
                  <strong>Health-Happiness Link:</strong> Life expectancy correlation (0.72) indicates health infrastructure improvements directly enhance well-being.
                </p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-sm text-gray-700">
                  <strong>Education Impact:</strong> Literacy rates show positive correlation (0.68), highlighting importance of educational investments.
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">🎯 Recommendations</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-sm text-gray-700">
                  <strong>Sustainable Growth:</strong> Focus on inclusive economic policies that benefit broader population segments.
                </p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-rose-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-sm text-gray-700">
                  <strong>Healthcare Investment:</strong> Strengthen primary healthcare systems and expand coverage to improve life expectancy.
                </p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-sm text-gray-700">
                  <strong>Environmental Balance:</strong> Address negative environmental correlation through green growth strategies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
 

  // Comparison Tab
  const ComparisonTab = () => {
    const indicator = mockData.indicators.find(i => i.code === comparisonIndicator);

    const addCountry = (countryCode) => {
      if (!comparisonCountries.includes(countryCode) && comparisonCountries.length < 8) {
        setComparisonCountries([...comparisonCountries, countryCode]);
      }
    };

    const removeCountry = (countryCode) => {
      if (comparisonCountries.length > 1) {
        setComparisonCountries(comparisonCountries.filter(c => c !== countryCode));
      }
    };

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Indicator</label>
            <select 
              value={comparisonIndicator}
              onChange={(e) => setComparisonIndicator(e.target.value)}
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            >
              {mockData.indicators.map(indicator => (
                <option key={indicator.code} value={indicator.code}>
                  {indicator.icon} {indicator.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Year</label>
            <select 
              value={comparisonYear}
              onChange={(e) => setComparisonYear(e.target.value)}
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            >
              {Array.from({length: 10}, (_, i) => 2015 + i).map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Add Country</label>
            <select 
              onChange={(e) => {
                if (e.target.value) {
                  addCountry(e.target.value);
                  e.target.value = '';
                }
              }}
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            >
              <option value="">Select country to add...</option>
              {mockData.countries
                .filter(country => !comparisonCountries.includes(country.code))
                .map(country => (
                  <option key={country.code} value={country.code}>
                    {country.flag} {country.name}
                  </option>
                ))}
            </select>
          </div>
        </div>

        {/* Selected countries display */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Selected Countries ({comparisonCountries.length}/8)</h4>
          <div className="flex flex-wrap gap-3">
            {comparisonCountries.map(countryCode => {
              const country = mockData.countries.find(c => c.code === countryCode);
              return (
                <div key={countryCode} className="flex items-center bg-indigo-100 rounded-lg px-3 py-2 group hover:bg-indigo-200 transition-colors">
                  <span className="mr-2">{country?.flag}</span>
                  <span className="text-sm font-medium text-indigo-800">{country?.name}</span>
                  {comparisonCountries.length > 1 && (
                    <button
                      onClick={() => removeCountry(countryCode)}
                      className="ml-2 text-indigo-600 hover:text-red-600 transition-colors"
                    >
                      ×
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Comparison Chart */}
        <div className="bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-xl border border-blue-100">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <BarChart3 className="w-7 h-7 mr-3 text-blue-500" />
            Country Comparison - {indicator?.name}
          </h3>
          
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="country" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Bar dataKey="happiness" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  // Render tab content
  const renderTabContent = () => {
    switch(activeTab) {
      case 'trends':
        return <CountryTrendsTab />;
      case 'regional':
        return <RegionalHappinessTab />;
      case 'snapshot':
        return <RegionalSnapshotTab />;
      case 'india':
        return <IndiaDashboard />;
      case 'comparison':
        return <ComparisonTab />;
        case 'happiness-indicators':
  return <HappinessIndicatorsTab />;
      default:
        return <CountryTrendsTab />;
    }
  };

  // Main render method
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-xl shadow-lg">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div className="ml-4">
                <h1 className="text-3xl font-bold text-gray-900">HappyData Platform</h1>
                <p className="text-gray-600 mt-1">Global Development & Happiness Analytics</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-4 mb-8">
          <TabButton 
            id="trends" 
            label="Country Trends" 
            icon={TrendingUp} 
            active={activeTab === 'trends'} 
            onClick={setActiveTab} 
          />
          <TabButton 
            id="regional" 
            label="Regional Happiness" 
            icon={Globe} 
            active={activeTab === 'regional'} 
            onClick={setActiveTab} 
          />
          <TabButton 
            id="happiness-indicators" 
            label="Happiness vs Indicators" 
            icon={Activity} 
            active={activeTab === 'happiness-indicators'} 
            onClick={setActiveTab} 
          />
          <TabButton 
            id="snapshot" 
            label="Regional Snapshot" 
            icon={MapPin} 
            active={activeTab === 'snapshot'} 
            onClick={setActiveTab} 
          />
          <TabButton 
            id="india" 
            label="India Dashboard" 
            icon={Target} 
            active={activeTab === 'india'} 
            onClick={setActiveTab} 
          />
          <TabButton 
            id="comparison" 
            label="Country Comparison" 
            icon={BarChart3} 
            active={activeTab === 'comparison'} 
            onClick={setActiveTab} 
          />
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </div>
  );
};

export default HappyDataPlatform;