import React, { useState } from 'react';
import { Shield, Copy, RefreshCw, Eye, EyeOff, Check, AlertTriangle } from 'lucide-react';

interface PasswordGeneratorProps {
  onPasswordGenerated: (password: string, strength: string, length: number) => void;
}

const PasswordGenerator: React.FC<PasswordGeneratorProps> = ({ onPasswordGenerated }) => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [showPassword, setShowPassword] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let charset = '';
    if (includeUppercase) charset += uppercase;
    if (includeLowercase) charset += lowercase;
    if (includeNumbers) charset += numbers;
    if (includeSymbols) charset += symbols;

    if (charset === '') {
      alert('Debe seleccionar al menos un tipo de carácter');
      return;
    }

    let generatedPassword = '';
    for (let i = 0; i < length; i++) {
      generatedPassword += charset.charAt(Math.floor(Math.random() * charset.length));
    }

    setPassword(generatedPassword);
    const strength = calculateStrength(generatedPassword);
    onPasswordGenerated(generatedPassword, strength, length);
  };

  const calculateStrength = (pass: string): string => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (pass.length >= 12) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score < 3) return 'Débil';
    if (score < 5) return 'Fuerte';
    return 'Muy Fuerte';
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Error al copiar:', err);
    }
  };

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case 'Débil': return 'text-red-600 bg-red-50';
      case 'Fuerte': return 'text-yellow-600 bg-yellow-50';
      case 'Muy Fuerte': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStrengthIcon = (strength: string) => {
    switch (strength) {
      case 'Débil': return <AlertTriangle className="w-4 h-4" />;
      case 'Fuerte': return <Shield className="w-4 h-4" />;
      case 'Muy Fuerte': return <Check className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Generador de Contraseñas</h2>
          <p className="text-gray-600">Crea contraseñas seguras y personalizables</p>
        </div>

        {/* Password Display */}
        <div className="mb-8">
          <div className="relative bg-gray-50 rounded-xl p-4 border-2 border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex-1 mr-4">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  readOnly
                  placeholder="Haz clic en 'Generar' para crear una contraseña"
                  className="w-full bg-transparent text-lg font-mono text-gray-900 focus:outline-none"
                />
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                <button
                  onClick={copyToClipboard}
                  disabled={!password}
                  className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50"
                >
                  {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
          
          {password && (
            <div className="mt-3 flex items-center justify-between">
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStrengthColor(calculateStrength(password))}`}>
                {getStrengthIcon(calculateStrength(password))}
                <span className="text-sm font-medium">Fortaleza: {calculateStrength(password)}</span>
              </div>
              <span className="text-sm text-gray-500">{password.length} caracteres</span>
            </div>
          )}
        </div>

        {/* Settings */}
        <div className="space-y-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Longitud: {length} caracteres
            </label>
            <input
              type="range"
              min="4"
              max="50"
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>4</span>
              <span>50</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
              <input
                type="checkbox"
                checked={includeUppercase}
                onChange={(e) => setIncludeUppercase(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
              />
              <span className="text-gray-700 font-medium">Mayúsculas (A-Z)</span>
            </label>

            <label className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
              <input
                type="checkbox"
                checked={includeLowercase}
                onChange={(e) => setIncludeLowercase(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
              />
              <span className="text-gray-700 font-medium">Minúsculas (a-z)</span>
            </label>

            <label className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
              <input
                type="checkbox"
                checked={includeNumbers}
                onChange={(e) => setIncludeNumbers(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
              />
              <span className="text-gray-700 font-medium">Números (0-9)</span>
            </label>

            <label className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
              <input
                type="checkbox"
                checked={includeSymbols}
                onChange={(e) => setIncludeSymbols(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
              />
              <span className="text-gray-700 font-medium">Símbolos (!@#$)</span>
            </label>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={generatePassword}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2"
        >
          <RefreshCw className="w-5 h-5" />
          <span>Generar Contraseña</span>
        </button>
      </div>
    </div>
  );
};

export default PasswordGenerator;