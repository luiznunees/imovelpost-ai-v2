import { useState, useEffect } from 'react';

export function usePropertyFlow() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState('');
    const [toastMessage, setToastMessage] = useState(null);

    const [url, setUrl] = useState('');
    const [propertyData, setPropertyData] = useState(null);
    const [copyData, setCopyData] = useState(null);
    const [finalImage, setFinalImage] = useState(null);
    const [carrosselImages, setCarrosselImages] = useState(null);

    // Customizações (Etapa 3 / LocalStorage)
    const [brand, setBrand] = useState({
        corPrimaria: '#2563eb',
        corSecundaria: '#1e40af',
        logoUrl: '',
        nomeCorretor: '',
        telefone: ''
    });

    // Load brand from local storage on mount
    useEffect(() => {
        const savedBrand = localStorage.getItem('imovelpost_brand');
        if (savedBrand) {
            setBrand(JSON.parse(savedBrand));
        }
    }, []);

    const saveBrand = (newBrand) => {
        const updated = { ...brand, ...newBrand };
        setBrand(updated);
        localStorage.setItem('imovelpost_brand', JSON.stringify(updated));
    };

    const showToast = (message, type = 'error') => {
        setToastMessage({ message, type });
        setTimeout(() => setToastMessage(null), 4000);
    };

    // Funções de API
    const handleScrape = async (targetUrl) => {
        try {
            setLoading('Acessando o imóvel, lendo e organizando dados com IA...');
            const res = await fetch('/api/scrape', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: targetUrl })
            });
            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Erro ao extrair dados');

            setPropertyData(data.propertyData);
            setStep(2);
        } catch (err) {
            showToast(err.message || "Não conseguimos acessar esse site. Tente outro formato ou verifique o link.");
        } finally {
            setLoading('');
        }
    };

    const handleGenerateCopy = async (formData) => {
        try {
            setLoading('Gerando textos publicitários com Inteligência Artificial...');
            // Merge com as edições manuais feitas pelo usuario no form
            const updatedPropertyData = { ...propertyData, ...formData.edits };
            setPropertyData(updatedPropertyData);

            const res = await fetch('/api/generate-copy', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    propertyData: updatedPropertyData,
                    formato: formData.formato,
                    tom: formData.tom
                })
            });
            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Erro na geração de copy');

            setCopyData({ ...data.copyData, formato: formData.formato });
            setStep(3);
        } catch (err) {
            showToast(err.message || "Erro ao gerar os textos. Tente novamente.");
        } finally {
            setLoading('');
        }
    };

    const handleGenerateImage = async () => {
        try {
            setLoading('Renderizando arte final moderna para o seu post...');
            const res = await fetch('/api/generate-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    propertyData,
                    copyData,
                    formato: copyData.formato,
                    options: brand
                })
            });
            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Erro ao gerar imagem');

            if (data.isCarrossel && Array.isArray(data.imageBase64)) {
                // Carrossel: armazena array de imagens, exibe a primeira
                setFinalImage(`data:image/png;base64,${data.imageBase64[0]}`);
                setCarrosselImages(data.imageBase64.map(b64 => `data:image/png;base64,${b64}`));
            } else {
                setFinalImage(`data:image/png;base64,${data.imageBase64}`);
                setCarrosselImages(null);
            }
            setStep(4);
        } catch (err) {
            showToast(err.message || 'Erro ao gerar a imagem no template. Tente novamente.');
        } finally {
            setLoading('');
        }
    };

    const resetFlow = () => {
        setStep(1);
        setUrl('');
        setPropertyData(null);
        setCopyData(null);
        setFinalImage(null);
    };

    return {
        step, setStep,
        loading,
        toastMessage,
        url, setUrl,
        propertyData, setPropertyData,
        copyData,
        finalImage,
        carrosselImages,
        brand, saveBrand,
        handleScrape,
        handleGenerateCopy,
        handleGenerateImage,
        resetFlow
    };
}
