import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Key, Globe, Building2 } from 'lucide-react';
import type { GenerationStep, GeneratedOnePager, AIProvider } from '../types';
import { enrichCompany } from '../services/enrichment';
import { generateOnePagerContent } from '../services/ai-generator';
import { saveOnePager, getAllOnePagers, deleteOnePager, getAnthropicKey, setAnthropicKey, getOpenAiKey, setOpenAiKey } from '../services/storage';
import { generateSlug } from '../utils/helpers';
import ProgressStepper from '../components/ProgressStepper';
import HistoryList from '../components/HistoryList';

const INITIAL_STEPS: GenerationStep[] = [
  { id: 'homepage', label: 'Fetching homepage data...', status: 'pending' },
  { id: 'github', label: 'Searching GitHub repos...', status: 'pending' },
  { id: 'npm', label: 'Checking npm registry...', status: 'pending' },
  { id: 'docker', label: 'Searching Docker Hub...', status: 'pending' },
  { id: 'ai', label: 'Generating personalized content with AI...', status: 'pending' },
  { id: 'render', label: 'Rendering one-pager...', status: 'pending' },
];

export default function GeneratorDashboard() {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState('');
  const [domain, setDomain] = useState('');
  const [provider, setProvider] = useState<AIProvider>('anthropic');
  const [apiKeyInput, setApiKeyInput] = useState(getAnthropicKey() || '');
  const [showApiKey, setShowApiKey] = useState(!getAnthropicKey());
  const [isGenerating, setIsGenerating] = useState(false);
  const [steps, setSteps] = useState<GenerationStep[]>(INITIAL_STEPS);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<GeneratedOnePager[]>(getAllOnePagers());

  const updateStep = useCallback((index: number, status: GenerationStep['status']) => {
    setSteps((prev) => prev.map((s, i) => (i === index ? { ...s, status } : s)));
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !domain.trim()) return;

    const key = apiKeyInput.trim();
    if (!key) {
      setError(`Please enter your ${provider === 'anthropic' ? 'Anthropic' : 'OpenAI'} API key`);
      setShowApiKey(true);
      return;
    }
    if (provider === 'anthropic') setAnthropicKey(key);
    else setOpenAiKey(key);
    setIsGenerating(true);
    setError(null);
    setSteps(INITIAL_STEPS.map((s) => ({ ...s, status: 'pending' as const })));

    try {
      const enrichment = await enrichCompany(companyName.trim(), domain.trim(), (step) => {
        setSteps((prev) =>
          prev.map((s, i) => {
            if (i < step) return { ...s, status: 'completed' as const };
            if (i === step) return { ...s, status: 'active' as const };
            return s;
          })
        );
      });

      setSteps((prev) => prev.map((s, i) => (i < 4 ? { ...s, status: 'completed' as const } : s)));
      updateStep(4, 'active');

      const content = await generateOnePagerContent(companyName.trim(), domain.trim(), enrichment, key, provider);
      updateStep(4, 'completed');
      updateStep(5, 'active');

      const slug = generateSlug(domain.trim());
      const onePager: GeneratedOnePager = {
        slug,
        company_name: companyName.trim(),
        domain: domain.trim(),
        enrichment,
        content,
        generated_at: new Date().toISOString(),
      };

      saveOnePager(onePager);
      updateStep(5, 'completed');
      setHistory(getAllOnePagers());
      await new Promise((r) => setTimeout(r, 800));
      navigate(`/onepager/${slug}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Generation failed';
      setError(message);
      setSteps((prev) => prev.map((s) => (s.status === 'active' ? { ...s, status: 'error' as const } : s)));
      setIsGenerating(false);
    }
  };

  const handleDelete = (slug: string) => {
    deleteOnePager(slug);
    setHistory(getAllOnePagers());
  };

  return (
    <div className="dash-page">
      <header className="dash-header">
        <div className="dash-header-inner">
          <div className="dash-logo">R</div>
          <h1 className="dash-title">Reo.Dev One-Pager Generator</h1>
        </div>
      </header>

      <main className="dash-main">
        {/* API Key */}
        {showApiKey && (
          <div className="api-banner">
            <div className="api-banner-heading" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Key style={{ width: 16, height: 16 }} />
                <span>{provider === 'anthropic' ? 'Anthropic' : 'OpenAI'} API Key</span>
              </div>
              <select 
                value={provider} 
                onChange={(e) => {
                  const newProvider = e.target.value as AIProvider;
                  setProvider(newProvider);
                  const existingKey = newProvider === 'anthropic' ? getAnthropicKey() : getOpenAiKey();
                  setApiKeyInput(existingKey || '');
                }}
                style={{ background: 'transparent', border: '1px solid rgba(0,0,0,0.1)', padding: '2px 8px', borderRadius: '4px', fontSize: '13px' }}
              >
                <option value="anthropic">Anthropic (Claude)</option>
                <option value="openai">OpenAI (GPT-4o)</option>
              </select>
            </div>
            <p>Required for AI content generation. Your key is stored locally and never sent to any server other than {provider === 'anthropic' ? 'Anthropic' : 'OpenAI'}.</p>
            <div className="api-row">
              <input
                type="password"
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                placeholder={provider === 'anthropic' ? "sk-ant-..." : "sk-..."}
                className="api-input"
              />
              <button
                className="api-save-btn"
                onClick={() => {
                  if (apiKeyInput.trim()) {
                    if (provider === 'anthropic') setAnthropicKey(apiKeyInput.trim());
                    else setOpenAiKey(apiKeyInput.trim());
                    setShowApiKey(false);
                  }
                }}
              >
                Save
              </button>
            </div>
          </div>
        )}

        {/* Generator Form */}
        <div className="gen-card">
          <div className="gen-card-title">
            <Sparkles style={{ width: 20, height: 20 }} />
            <h2>Generate a One-Pager</h2>
          </div>

          <form onSubmit={handleGenerate}>
            <div className="field-group">
              <label className="field-label">
                <Building2 /> Company Name
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Langfuse"
                disabled={isGenerating}
                className="field-input"
              />
            </div>
            <div className="field-group">
              <label className="field-label">
                <Globe /> Company Domain
              </label>
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="e.g. langfuse.com"
                disabled={isGenerating}
                className="field-input"
              />
            </div>

            {error && <div className="error-box">{error}</div>}

            <button type="submit" disabled={isGenerating || !companyName.trim() || !domain.trim()} className="gen-btn">
              {isGenerating ? 'Generating...' : 'Generate One-Pager →'}
            </button>
          </form>

          {isGenerating && <ProgressStepper steps={steps} />}
        </div>

        {/* Change key */}
        {!showApiKey && ((provider === 'anthropic' && getAnthropicKey()) || (provider === 'openai' && getOpenAiKey())) && (
          <button className="change-key-btn" onClick={() => setShowApiKey(true)}>
            <Key style={{ width: 12, height: 12 }} /> Change API Key
          </button>
        )}

        {/* History */}
        <h3 className="history-title">Previously Generated</h3>
        <HistoryList items={history} onDelete={handleDelete} />
      </main>
    </div>
  );
}
