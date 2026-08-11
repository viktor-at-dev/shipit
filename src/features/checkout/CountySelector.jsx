import countiesData from '../../data/counties.json';

export default function CountySelector({ 
  selectedCounty, 
  setSelectedCounty, 
  selectedSubCounty, 
  setSelectedSubCounty,
  error 
}) {
  const countiesList = Object.keys(countiesData);
  const availableSubCounties = selectedCounty ? countiesData[selectedCounty] || [] : [];

  const handleCountyChange = (e) => {
    const county = e.target.value;
    setSelectedCounty(county);
    setSelectedSubCounty(''); // Reset sub-county when county changes
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* County Select */}
        <div>
          <label 
            htmlFor="county-select" 
            className="block text-sm font-medium text-slate-200 mb-1"
          >
            County <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <select
              id="county-select"
              value={selectedCounty}
              onChange={handleCountyChange}
              className={`w-full rounded-lg bg-slate-800 py-3 px-4 text-white border text-sm appearance-none focus:outline-none focus:ring-2 min-h-[44px] ${
                error ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-700 focus:border-emerald-500 focus:ring-emerald-500/20'
              }`}
              aria-required="true"
              aria-invalid={!!error}
            >
              <option value="">-- Select County --</option>
              {countiesList.map((county) => (
                <option key={county} value={county}>
                  {county}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-3.5 text-slate-400">
              ▼
            </div>
          </div>
        </div>

        {/* Sub-County / Constituency Select */}
        <div>
          <label 
            htmlFor="sub-county-select" 
            className="block text-sm font-medium text-slate-200 mb-1"
          >
            Sub-County / Area <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <select
              id="sub-county-select"
              value={selectedSubCounty}
              onChange={(e) => setSelectedSubCounty(e.target.value)}
              disabled={!selectedCounty}
              className="w-full rounded-lg bg-slate-800 py-3 px-4 text-white border border-slate-700 text-sm appearance-none focus:outline-none focus:ring-2 focus:border-emerald-500 focus:ring-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
              aria-required="true"
            >
              <option value="">
                {selectedCounty ? '-- Select Sub-County --' : 'Select County first'}
              </option>
              {availableSubCounties.map((subCounty) => (
                <option key={subCounty} value={subCounty}>
                  {subCounty}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-3.5 text-slate-400">
              ▼
            </div>
          </div>
        </div>
      </div>

      {error && (
        <p className="text-xs text-red-400 flex items-center gap-1" role="alert">
          <span>Please try again  ERROR</span> {error}
        </p>
      )}
    </div>
  );
}