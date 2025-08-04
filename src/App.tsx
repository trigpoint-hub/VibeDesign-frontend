import React, { useState, useRef } from 'react';
import { Upload, Palette, Wand2, Globe, FileText, Image, Video, Loader2, Sparkles, Shield, ChevronDown } from 'lucide-react';

function App() {
  const [prompt, setPrompt] = useState('');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [brandColor, setBrandColor] = useState('#3B82F6');
  const [isGenerating, setIsGenerating] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState('');
  const [showThemeDropdown, setShowThemeDropdown] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const colorPresets = [
    '#3B82F6', '#EF4444', '#10B981', '#F59E0B',
    '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16'
  ];

  // Mock Shopify themes data
  const shopifyThemes = {
    live: { id: 'live-theme', name: 'Dawn (Live)', status: 'live' },
    inactive: [
      { id: 'theme-1', name: 'Dawn - Copy', status: 'inactive', lastModified: '2 days ago' },
      { id: 'theme-2', name: 'Craft', status: 'inactive', lastModified: '1 week ago' },
      { id: 'theme-3', name: 'Sense', status: 'inactive', lastModified: '2 weeks ago' },
      { id: 'theme-4', name: 'Studio', status: 'inactive', lastModified: '1 month ago' }
    ]
  };

  const handleFileUpload = (files: FileList) => {
    const newFiles = Array.from(files);
    setUploadedFiles(prev => [...prev, ...newFiles]);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    handleFileUpload(files);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsGenerating(false);
  };

  const mockLayouts = [
    {
      id: 1,
      title: 'Hero + Features Layout',
      description: 'Clean hero section with feature highlights',
      thumbnail: 'https://images.pexels.com/photos/326402/pexels-photo-326402.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 2,
      title: 'Product Showcase',
      description: 'Grid-based product display with CTA',
      thumbnail: 'https://images.pexels.com/photos/35550/iphone-smartphone-mobile-phone-apple.jpg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    },
    {
      id: 3,
      title: 'Minimal Landing',
      description: 'Simple, conversion-focused design',
      thumbnail: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">VibeDesign</h1>
              <span className="px-2 py-1 text-xs font-medium text-blue-700 bg-blue-100 rounded-full">
                AI Powered
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-slate-600 hover:text-slate-900 transition-colors">
                Help
              </button>
              <button className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                Sign In
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Input Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200/60 p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Describe Your Page</h2>
                  <p className="text-sm text-slate-600">Tell our AI what kind of Shopify page you want to create</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Page Description *
                  </label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., Create a modern product landing page for eco-friendly water bottles with a hero section, product features, customer testimonials, and a strong call-to-action..."
                    className="w-full h-32 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-colors"
                  />
                  <div className="flex justify-between items-center mt-2">
                    <p className="text-xs text-slate-500">Be specific about layout, content, and style preferences</p>
                    <span className={`text-xs ${prompt.length > 50 ? 'text-green-600' : 'text-slate-400'}`}>
                      {prompt.length}/500
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Reference Website (Optional)
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="url"
                      value={referenceUrl}
                      onChange={(e) => setReferenceUrl(e.target.value)}
                      placeholder="https://example.com"
                      className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Paste a URL for style inspiration</p>
                </div>
              </div>
            </div>

            {/* File Upload Section */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200/60 p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Upload className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Upload Assets</h2>
                  <p className="text-sm text-slate-600">Add your logos, images, and videos</p>
                </div>
              </div>

              <div
                className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-colors cursor-pointer"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                    <Upload className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Drop files here or click to upload</p>
                    <p className="text-xs text-slate-500">PNG, JPG, MP4 files up to 10MB each</p>
                  </div>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
                  className="hidden"
                />
              </div>

              {uploadedFiles.length > 0 && (
                <div className="mt-4 space-y-2">
                  <p className="text-sm font-medium text-slate-700">Uploaded Files ({uploadedFiles.length})</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg">
                        {file.type.startsWith('image/') ? (
                          <Image className="w-4 h-4 text-blue-600" />
                        ) : (
                          <Video className="w-4 h-4 text-purple-600" />
                        )}
                        <span className="text-xs text-slate-600 truncate">{file.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Brand Color Section */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200/60 p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Palette className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Brand Colors</h2>
                  <p className="text-sm text-slate-600">Choose your primary brand color</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div
                    className="w-12 h-12 rounded-lg border-2 border-white shadow-sm cursor-pointer ring-2 ring-slate-200 hover:ring-slate-300 transition-colors"
                    style={{ backgroundColor: brandColor }}
                    onClick={() => setShowColorPicker(!showColorPicker)}
                  />
                  <div className="flex-1">
                    <input
                      type="text"
                      value={brandColor}
                      onChange={(e) => setBrandColor(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                      placeholder="#3B82F6"
                    />
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-slate-700 mb-3">Quick Presets</p>
                  <div className="grid grid-cols-8 gap-2">
                    {colorPresets.map((color) => (
                      <button
                        key={color}
                        className={`w-8 h-8 rounded-lg border-2 transition-all hover:scale-110 ${
                          brandColor === color ? 'border-slate-900 ring-2 ring-slate-200' : 'border-white shadow-sm'
                        }`}
                        style={{ backgroundColor: color }}
                        onClick={() => setBrandColor(color)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Theme Selector Section */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200/60 p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Theme Selection</h2>
                  <p className="text-sm text-slate-600">Choose a non-active theme for safe editing</p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-blue-900 mb-1">Safety First</p>
                    <p className="text-sm text-blue-800">
                      VibeDesign never edits your live theme. Please duplicate your current live theme in Shopify 
                      and select one of the non-active themes below for editing.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Select Theme to Edit *
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowThemeDropdown(!showThemeDropdown)}
                      className="w-full px-4 py-3 text-left border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white hover:bg-slate-50 flex items-center justify-between"
                    >
                      <span className={selectedTheme ? 'text-slate-900' : 'text-slate-500'}>
                        {selectedTheme 
                          ? shopifyThemes.inactive.find(theme => theme.id === selectedTheme)?.name
                          : 'Choose a theme to edit...'
                        }
                      </span>
                      <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${showThemeDropdown ? 'rotate-180' : ''}`} />
                    </button>

                    {showThemeDropdown && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-slate-300 rounded-lg shadow-lg">
                        {/* Live Theme (Disabled) */}
                        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                              <div>
                                <p className="text-sm font-medium text-slate-600">{shopifyThemes.live.name}</p>
                                <p className="text-xs text-slate-500">Currently Live - Protected</p>
                              </div>
                            </div>
                            <Shield className="w-4 h-4 text-slate-400" />
                          </div>
                        </div>

                        {/* Inactive Themes */}
                        <div className="max-h-48 overflow-y-auto">
                          {shopifyThemes.inactive.map((theme) => (
                            <button
                              key={theme.id}
                              type="button"
                              onClick={() => {
                                setSelectedTheme(theme.id);
                                setShowThemeDropdown(false);
                              }}
                              className="w-full px-4 py-3 text-left hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-b-0"
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
                                  <div>
                                    <p className="text-sm font-medium text-slate-900">{theme.name}</p>
                                    <p className="text-xs text-slate-500">Last modified {theme.lastModified}</p>
                                  </div>
                                </div>
                                {selectedTheme === theme.id && (
                                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Only inactive themes can be selected for editing
                  </p>
                </div>

                {selectedTheme && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <p className="text-sm font-medium text-green-800">
                        Selected: {shopifyThemes.inactive.find(theme => theme.id === selectedTheme)?.name}
                      </p>
                    </div>
                    <p className="text-xs text-green-700 mt-1">
                      This theme will be safely edited by VibeDesign
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || !selectedTheme || isGenerating}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-3"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Generating Your Page...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  <span>Generate Page Designs</span>
                </>
              )}
            </button>
          </div>

          {/* Right Panel - Preview Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200/60 p-6 sticky top-24">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">AI Suggestions</h2>
                  <p className="text-sm text-slate-600">Generated layout ideas</p>
                </div>
              </div>

              {isGenerating ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="bg-slate-200 h-24 rounded-lg mb-2"></div>
                      <div className="bg-slate-200 h-4 rounded w-3/4 mb-1"></div>
                      <div className="bg-slate-200 h-3 rounded w-1/2"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {mockLayouts.map((layout) => (
                    <div
                      key={layout.id}
                      className="border border-slate-200 rounded-lg p-3 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group"
                    >
                      <img
                        src={layout.thumbnail}
                        alt={layout.title}
                        className="w-full h-20 object-cover rounded-md mb-3 group-hover:scale-105 transition-transform"
                      />
                      <h3 className="font-medium text-slate-900 text-sm mb-1">{layout.title}</h3>
                      <p className="text-xs text-slate-600">{layout.description}</p>
                      <div className="mt-2 flex justify-between items-center">
                        <span className="text-xs text-blue-600 font-medium">View Details</span>
                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      </div>
                    </div>
                  ))}
                  
                  {!prompt && (
                    <div className="text-center py-8 text-slate-500">
                      <Wand2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p className="text-sm">Enter a description to see AI-generated suggestions</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;