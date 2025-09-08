import React, { useState } from 'react';
import { Play, CheckCircle, AlertCircle, Sparkles, Calculator, Zap } from 'lucide-react';
import { Question } from '../types';

interface QuestionSolverProps {
  question: Question;
  questionNumber: number;
}

export const QuestionSolver: React.FC<QuestionSolverProps> = ({
  question,
  questionNumber
}) => {
  const [values, setValues] = useState<{ [key: string]: string }>({});
  const [result, setResult] = useState<string>('');
  const [isCalculating, setIsCalculating] = useState(false);
  const [hasResult, setHasResult] = useState(false);

  const handleInputChange = (variable: string, value: string) => {
    setValues(prev => ({ ...prev, [variable]: value }));
    setHasResult(false);
    setResult('');
  };

  const executeCode = () => {
    setIsCalculating(true);
    
    // Simulate Python execution with JavaScript
    setTimeout(() => {
      try {
        const numericValues: { [key: string]: number } = {};
        
        // Convert string values to numbers
        for (const variable of question.variables) {
          const value = parseFloat(values[variable]);
          if (isNaN(value)) {
            throw new Error(`Invalid value for ${variable}`);
          }
          numericValues[variable] = value;
        }

        // Simple JavaScript execution simulation
        let output = '';
        
        if (question.pythonCode.includes('var1 * var2')) {
          const result = numericValues[question.variables[0]] * numericValues[question.variables[1]];
          output = `The area is ${result} square units`;
        } else if (question.pythonCode.includes('math.pi * (var1 ** 2)')) {
          const result = Math.PI * Math.pow(numericValues[question.variables[0]], 2);
          output = `The area is ${result.toFixed(2)} square units`;
        } else if (question.pythonCode.includes('(4/3) * math.pi * (var1 ** 3)')) {
          const result = (4/3) * Math.PI * Math.pow(numericValues[question.variables[0]], 3);
          output = `The volume is ${result.toFixed(2)} cubic units`;
        } else if (question.pythonCode.includes('var1 / var2')) {
          const result = numericValues[question.variables[0]] / numericValues[question.variables[1]];
          output = `The average velocity is ${result.toFixed(2)} m/s`;
        } else {
          output = 'Calculation completed successfully';
        }

        setResult(output);
        setHasResult(true);
      } catch (error) {
        setResult('Error: Please check your input values');
      }
      
      setIsCalculating(false);
    }, 800);
  };

  const canCalculate = question.variables.every(variable => 
    values[variable] && !isNaN(parseFloat(values[variable]))
  );

  const renderQuestionText = () => {
    let text = question.text;
    question.variables.forEach((variable, index) => {
      const placeholder = `{var${index + 1}}`;
      const inputField = `<input-${variable}>`;
      text = text.replace(placeholder, inputField);
    });
    
    return text.split(/(<input-[^>]+>)/).map((part, index) => {
      if (part.startsWith('<input-')) {
        const variable = part.match(/input-([^>]+)/)?.[1];
        if (variable) {
          return (
            <input
              key={index}
              type="number"
              step="any"
              value={values[variable] || ''}
              onChange={(e) => handleInputChange(variable, e.target.value)}
              className="inline-block mx-1 px-3 py-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-gold outline-none min-w-[100px] text-center"
              placeholder={`Enter ${variable}`}
            />
          );
        }
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
      <div className="bg-gradient-to-r from-navy via-blue-900 to-navy text-white p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold/10 to-[#192841]/20"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/10 rounded-full translate-y-12 -translate-x-12"></div>
        
        <h3 className="text-2xl font-bold flex items-center space-x-4 relative z-10">
          <div className="relative">
            <span className="bg-gradient-to-r from-gold to-yellow-500 text-navy rounded-2xl w-12 h-12 flex items-center justify-center text-lg font-bold shadow-lg">
            {questionNumber}
          </span>
            <Sparkles className="h-4 w-4 text-yellow-300 absolute -top-1 -right-1 animate-pulse" />
          </div>
          <span>{question.title}</span>
        </h3>
      </div>
      
      <div className="p-8">
        <div className="text-xl text-gray-800 mb-8 leading-relaxed font-medium">
          {renderQuestionText()}
        </div>
        
        <div className="flex items-center space-x-6 mb-8">
          <button
            onClick={executeCode}
            disabled={!canCalculate || isCalculating}
            className="flex items-center space-x-3 bg-gradient-to-r from-gold to-yellow-500 hover:from-yellow-500 hover:to-gold disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            {isCalculating ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <Calculator className="h-5 w-5" />
                <span>Solve Problem</span>
              </>
            )}
          </button>
          
          {hasResult && (
            <div className="flex items-center space-x-3 text-green-600 bg-green-50 px-4 py-2 rounded-lg border border-green-200">
              <CheckCircle className="h-6 w-6" />
              <span className="font-semibold">Solution Complete!</span>
              <Zap className="h-4 w-4 text-gold animate-pulse" />
            </div>
          )}
        </div>
        
        {result && (
          <div className="bg-gradient-to-r from-green-50 via-blue-50 to-purple-50 border-2 border-gold/30 p-6 rounded-2xl shadow-lg">
            <div className="flex items-start space-x-4">
              <div className="bg-gradient-to-r from-gold to-yellow-500 rounded-2xl p-3 shadow-lg">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-2 text-lg flex items-center space-x-2">
                  <span>Solution:</span>
                  <Sparkles className="h-4 w-4 text-gold" />
                </h4>
                <p className="text-gray-700 text-xl font-medium bg-white/60 p-4 rounded-lg border border-white/40">{result}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};