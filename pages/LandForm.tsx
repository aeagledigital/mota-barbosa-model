
import React, { useState, useEffect, useRef } from 'react';
import { LandListing } from '../types';

interface LandFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
  initialData?: LandListing | null;
}

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, className = '', error, id, ...props }) => {
    // Generate a unique ID if one isn't provided to link label and input correctly
    const uniqueId = id || props.name || Math.random().toString(36).substr(2, 9);
    const isReadOnly = props.readOnly;
    
    return (
      <div className={className}>
        <label htmlFor={uniqueId} className="block text-sm font-semibold text-slate-700 mb-1.5">
          {label}
        </label>
        <input
          id={uniqueId}
          aria-invalid={!!error}
          aria-describedby={error ? `${uniqueId}-error` : undefined}
          className={`w-full px-4 py-2.5 border rounded-lg shadow-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200 ${
            isReadOnly ? 'bg-slate-100 cursor-not-allowed text-slate-500' : 'bg-white'
          } ${
            error 
            ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
            : 'border-slate-300 focus:ring-emerald-500 focus:border-transparent'
          }`}
          {...props}
        />
        {error && (
            <p id={`${uniqueId}-error`} className="mt-1 text-sm text-red-600" role="alert">
                {error}
            </p>
        )}
      </div>
    );
};

interface TextAreaFieldProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    error?: string;
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({ label, className = '', error, id, ...props }) => {
  const uniqueId = id || props.name || Math.random().toString(36).substr(2, 9);
  
  return (
    <div className={className}>
      <label htmlFor={uniqueId} className="block text-sm font-semibold text-slate-700 mb-1.5">
        {label}
      </label>
      <textarea
        id={uniqueId}
        aria-invalid={!!error}
        aria-describedby={error ? `${uniqueId}-error` : undefined}
        className={`w-full px-4 py-2.5 bg-white border rounded-lg shadow-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200 ${
            error 
            ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
            : 'border-slate-300 focus:ring-emerald-500 focus:border-transparent'
        }`}
        {...props}
      />
      {error && (
            <p id={`${uniqueId}-error`} className="mt-1 text-sm text-red-600" role="alert">
                {error}
            </p>
      )}
    </div>
  );
};

const LandForm: React.FC<LandFormProps> = ({ onSubmit, onCancel, initialData }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    fullAddress: '',
    price: '',
    tags: '',
    features: '',
    description: '',
    area: '',
    solarPosition: '',
    propertyType: '',
    images: '',
    code: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        location: initialData.location,
        fullAddress: initialData.fullAddress,
        price: initialData.price,
        tags: initialData.tags.join(', '),
        features: initialData.features.join(', '),
        description: initialData.description,
        area: initialData.area,
        solarPosition: initialData.solarPosition,
        propertyType: initialData.propertyType,
        images: initialData.images.join(', '),
        code: initialData.code
      });
    } else {
      // Gera código automático se for um novo cadastro
      // Formato: 7 + 3 dígitos aleatórios (ex: 7042)
      const randomCode = '7' + Math.floor(Math.random() * 1000).toString().padStart(3, '0');
      setFormData(prev => ({ ...prev, code: randomCode }));
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Limpa erro ao digitar
    if (errors[name]) {
        setErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors[name];
            return newErrors;
        });
    }
  };

  // Processamento de imagem para Base64 com redimensionamento
  const processFile = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 800; // Reduz largura para max 800px
          const scaleSize = MAX_WIDTH / img.width;
          canvas.width = MAX_WIDTH;
          canvas.height = img.height * scaleSize;
          
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
          
          // Comprime para JPEG 0.7 de qualidade
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          resolve(dataUrl);
        };
        img.onerror = (err) => reject(err);
      };
      reader.onerror = (err) => reject(err);
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files);
      const processedImages: string[] = [];

      for (const file of files) {
        try {
            const base64 = await processFile(file);
            processedImages.push(base64);
        } catch (error) {
            console.error("Erro ao processar imagem", error);
            alert("Erro ao processar uma das imagens.");
        }
      }

      // Adiciona as novas imagens à string existente
      const currentImages = formData.images ? formData.images.split(',').map(s => s.trim()).filter(Boolean) : [];
      const newImagesList = [...currentImages, ...processedImages];
      
      setFormData(prev => ({ ...prev, images: newImagesList.join(', ') }));
    }
  };

  const removeImage = (indexToRemove: number) => {
    const currentImages = formData.images.split(',').map(s => s.trim()).filter(Boolean);
    const newImages = currentImages.filter((_, index) => index !== indexToRemove);
    setFormData(prev => ({ ...prev, images: newImages.join(', ') }));
  };

  // Drag and Drop handlers
  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };
  const onDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const files = Array.from(e.dataTransfer.files);
        const processedImages: string[] = [];

        for (const file of files) {
             if (!file.type.startsWith('image/')) continue;
             try {
                const base64 = await processFile(file);
                processedImages.push(base64);
             } catch (error) { console.error(error); }
        }

        const currentImages = formData.images ? formData.images.split(',').map(s => s.trim()).filter(Boolean) : [];
        const newImagesList = [...currentImages, ...processedImages];
        setFormData(prev => ({ ...prev, images: newImagesList.join(', ') }));
    }
  };

  const validateForm = () => {
      const newErrors: Record<string, string> = {};
      
      if (!formData.title.trim()) newErrors.title = "O título é obrigatório.";
      if (!formData.price.trim()) newErrors.price = "O valor é obrigatório.";
      if (!formData.location.trim()) newErrors.location = "A localização é obrigatória.";
      if (!formData.description.trim()) newErrors.description = "A descrição é obrigatória.";
      if (!formData.code.trim()) newErrors.code = "O código é obrigatório.";

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
        // Foca no primeiro campo com erro para acessibilidade
        const firstErrorKey = Object.keys(errors)[0];
        const element = document.getElementsByName(firstErrorKey)[0];
        if (element) {
            element.focus();
        }
        return;
    }

    const processedData = {
      ...formData,
      tags: formData.tags.split(',').map(s => s.trim()).filter(Boolean),
      features: formData.features.split(',').map(s => s.trim()).filter(Boolean),
      images: formData.images.split(',').map(s => s.trim()).filter(Boolean),
      imageUrl: formData.images.split(',').map(s => s.trim()).filter(Boolean)[0] || ''
    };

    if (initialData) {
        onSubmit({ ...processedData, id: initialData.id });
    } else {
        onSubmit(processedData);
    }
  };

  // Helper para renderizar preview
  const getPreviewImages = () => {
    return formData.images.split(',').map(s => s.trim()).filter(Boolean);
  };

  return (
    <main className="bg-slate-100 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-5xl">
         {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
                 <h1 className="text-3xl font-bold text-slate-900">
                    {initialData ? 'Editar Terreno' : 'Novo Anúncio'}
                 </h1>
                 <p className="text-slate-500 mt-1">Preencha as informações abaixo para publicar o terreno.</p>
            </div>
             <button
              onClick={onCancel}
              className="text-slate-600 hover:text-emerald-600 font-semibold transition-colors flex items-center focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded p-1"
            >
              <span className="mr-2">&larr;</span> Voltar ao Painel
            </button>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden" noValidate>
            
            {/* Section 1: Basic Info */}
            <div className="p-8 border-b border-slate-100">
                <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                    <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3 text-sm font-bold">1</span>
                    Informações Principais
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField 
                        name="title" 
                        label="Título do Anúncio" 
                        value={formData.title} 
                        onChange={handleChange} 
                        required 
                        placeholder="Ex: Terreno com Vista para o Rio"
                        className="md:col-span-2"
                        error={errors.title}
                    />
                     <InputField 
                        name="code" 
                        label="Código de Referência" 
                        value={formData.code} 
                        onChange={handleChange} 
                        required 
                        readOnly
                        placeholder="Gerado automaticamente"
                        error={errors.code}
                    />
                    <InputField 
                        name="price" 
                        label="Valor de Venda" 
                        value={formData.price} 
                        onChange={handleChange} 
                        required 
                        placeholder="Ex: R$ 150.000"
                        error={errors.price}
                    />
                </div>
            </div>

            {/* Section 2: Location & Details */}
             <div className="p-8 border-b border-slate-100 bg-slate-50/50">
                <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                    <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3 text-sm font-bold">2</span>
                    Localização e Detalhes
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField 
                        name="location" 
                        label="Cidade/Estado" 
                        value={formData.location} 
                        onChange={handleChange} 
                        required 
                        placeholder="Ex: Alter do Chão/PA"
                        error={errors.location}
                    />
                    <InputField 
                        name="fullAddress" 
                        label="Endereço Completo" 
                        value={formData.fullAddress} 
                        onChange={handleChange} 
                        required 
                        placeholder="Rua, Número, Bairro, CEP"
                    />

                     <InputField 
                        name="area" 
                        label="Área Total" 
                        value={formData.area} 
                        onChange={handleChange} 
                        required 
                        placeholder="Ex: 450m²"
                    />
                    <InputField 
                        name="propertyType" 
                        label="Tipo de Imóvel" 
                        value={formData.propertyType} 
                        onChange={handleChange} 
                        required 
                        placeholder="Ex: Loteamento"
                    />
                     <InputField 
                        name="solarPosition" 
                        label="Posição Solar" 
                        value={formData.solarPosition} 
                        onChange={handleChange} 
                        required 
                        placeholder="Ex: Nascente"
                    />
                </div>
            </div>

            {/* Section 3: Description & Features */}
            <div className="p-8 border-b border-slate-100">
                <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                    <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3 text-sm font-bold">3</span>
                    Descrição e Atrativos
                </h2>
                 <div className="space-y-6">
                    <TextAreaField
                        name="description"
                        label="Descrição Detalhada"
                        value={formData.description}
                        onChange={handleChange}
                        rows={5}
                        required
                        placeholder="Descreva os pontos fortes do terreno, arredores e potencial..."
                        error={errors.description}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField 
                            name="features" 
                            label="Características" 
                            value={formData.features} 
                            onChange={handleChange} 
                            required 
                            placeholder="Separe por vírgula. Ex: Plano, Murado"
                        />
                         <InputField 
                            name="tags" 
                            label="Tags para Busca" 
                            value={formData.tags} 
                            onChange={handleChange} 
                            required 
                            placeholder="Separe por vírgula. Ex: Investimento, Praia"
                        />
                    </div>
                 </div>
            </div>

             {/* Section 4: Media Upload */}
             <div className="p-8 bg-slate-50/50">
                 <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                    <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3 text-sm font-bold">4</span>
                    Imagens (Upload ou URL)
                </h2>
                
                {/* Visual Image Manager */}
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-semibold text-slate-700">Galeria de Fotos</label>
                        <span className="text-xs text-slate-500">{getPreviewImages().length} fotos adicionadas</span>
                    </div>

                    {/* Upload Area */}
                    <div 
                        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer mb-6 ${isDragging ? 'border-emerald-500 bg-emerald-50' : 'border-slate-300 hover:bg-white hover:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-500'}`}
                        onDragOver={onDragOver}
                        onDragLeave={onDragLeave}
                        onDrop={onDrop}
                        onClick={() => fileInputRef.current?.click()}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                fileInputRef.current?.click();
                            }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-label="Clique ou arraste imagens para fazer upload"
                    >
                        <input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handleFileUpload} 
                            className="hidden" 
                            multiple 
                            accept="image/*"
                        />
                        <div className="flex flex-col items-center justify-center text-slate-500">
                            <svg className="w-12 h-12 mb-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                            <p className="font-medium text-lg">Clique para adicionar fotos</p>
                            <p className="text-sm mt-1">ou arraste e solte seus arquivos aqui</p>
                        </div>
                    </div>

                    {/* Image Previews */}
                    {getPreviewImages().length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
                            {getPreviewImages().map((img, index) => (
                                <div key={index} className="relative group rounded-lg overflow-hidden border border-slate-200 shadow-sm aspect-square bg-white">
                                    <img src={img} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                                    <button 
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-500"
                                        aria-label={`Remover imagem ${index + 1}`}
                                    >
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Legacy URL Input (Hidden logic but visible for manual edits if needed, simplified visually) */}
                <div className="mt-8 pt-6 border-t border-slate-200">
                    <button 
                        type="button"
                        onClick={() => {
                             const el = document.getElementById('manual-url-input');
                             if(el) el.classList.toggle('hidden');
                        }}
                        className="text-xs text-slate-500 underline hover:text-emerald-600 mb-2"
                    >
                        Inserir URLs manualmente (Avançado)
                    </button>
                    <div id="manual-url-input" className="hidden">
                         <TextAreaField
                            name="images"
                            label="URLs das Imagens (Raw)"
                            value={formData.images}
                            onChange={handleChange}
                            rows={3}
                            placeholder="URLs separadas por vírgula"
                        />
                    </div>
                </div>
             </div>

            {/* Footer Actions */}
          <div className="px-8 py-6 bg-slate-100 flex items-center justify-end space-x-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2.5 text-slate-600 font-bold bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:text-slate-800 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-8 py-2.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 focus:ring-4 focus:ring-emerald-500/30 transition-all shadow-lg hover:shadow-emerald-500/30 transform hover:-translate-y-0.5 outline-none"
            >
              {initialData ? 'Salvar Alterações' : 'Publicar Terreno'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default LandForm;
