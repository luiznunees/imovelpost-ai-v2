import React, { useState } from 'react';
import { Link, Image, Building2, PaintBucket, Smartphone, LayoutGrid, Download, Share2, ArrowRight } from 'lucide-react';
import { Skeleton } from './UXComponents';

export function Step1Input({ url, setUrl, handleScrape, loading }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-2xl mx-auto text-center px-4">
            <div className="bg-blue-100 p-4 rounded-full mb-6 text-blue-600">
                <Building2 size={48} />
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Crie Posts Incríveis em Segundos</h1>
            <p className="text-gray-500 mb-8 text-lg">Cole o link do seu imóvel (ZAP, OLX, imobiliária) e nossa IA monta os textos e o layout completo para você postar.</p>

            <div className="w-full relative shadow-sm rounded-xl">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                    <Link size={20} />
                </div>
                <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://sua-imobiliaria.com.br/imovel-123"
                    className="block w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 text-lg transition-all"
                    disabled={!!loading}
                />
            </div>

            {loading ? (
                <div className="mt-8 text-center text-blue-600 animate-pulse font-medium text-lg flex items-center gap-2">
                    <span className="spinner w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin inline-block"></span>
                    {loading}
                </div>
            ) : (
                <button
                    onClick={() => handleScrape(url)}
                    disabled={!url || !!loading}
                    className="mt-6 bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 font-bold py-4 px-8 rounded-xl w-full flex justify-center items-center gap-2 text-lg transition-all shadow-md hover:shadow-lg"
                >
                    Extrair Dados e Criar Magia <ArrowRight size={20} />
                </button>
            )}
        </div>
    );
}

export function Step2Preview({ propertyData, handleGenerateCopy, loading }) {
    const [edits, setEdits] = useState(propertyData || {});
    const [formato, setFormato] = useState('feed');
    const [tom, setTom] = useState('profissional');

    const handleChange = (e) => {
        setEdits({ ...edits, [e.target.name]: e.target.value });
    };

    if (!propertyData) return <Skeleton />;

    return (
        <div className="max-w-4xl mx-auto py-8">
            <h2 className="text-3xl font-bold mb-8 text-center">Os dados estão corretos?</h2>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Lado Esquerdo: Edição via Form */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-lg mb-4">Dados Encontrados</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Título</label>
                            <input name="titulo" value={edits.titulo || ''} onChange={handleChange} className="w-full p-2 border rounded" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Preço (R$)</label>
                                <input name="preco_formatado" value={edits.preco_formatado || ''} onChange={handleChange} className="w-full p-2 border rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Quartos</label>
                                <input type="number" name="quartos" value={edits.quartos || ''} onChange={handleChange} className="w-full p-2 border rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Banheiros</label>
                                <input type="number" name="banheiros" value={edits.banheiros || ''} onChange={handleChange} className="w-full p-2 border rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Vagas</label>
                                <input type="number" name="vagas" value={edits.vagas || ''} onChange={handleChange} className="w-full p-2 border rounded" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Endereço / Bairro</label>
                            <input name="bairro" value={edits.bairro || ''} onChange={handleChange} className="w-full p-2 border rounded" />
                        </div>
                    </div>
                </div>

                {/* Lado Direito: Parâmetros da IA em si */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="font-semibold text-lg mb-4">Formato da Arte</h3>
                        <div className="grid grid-cols-3 gap-3">
                            <button
                                onClick={() => setFormato('feed')}
                                className={`flex flex-col items-center justify-center p-4 border rounded-xl gap-2 transition-all ${formato === 'feed' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'hover:bg-gray-50'}`}>
                                <LayoutGrid size={24} /> Feed
                            </button>
                            <button
                                onClick={() => setFormato('story')}
                                className={`flex flex-col items-center justify-center p-4 border rounded-xl gap-2 transition-all ${formato === 'story' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'hover:bg-gray-50'}`}>
                                <Smartphone size={24} /> Story
                            </button>
                            <button
                                onClick={() => setFormato('carrossel')}
                                className={`flex flex-col items-center justify-center p-4 border rounded-xl gap-2 transition-all text-xs ${formato === 'carrossel' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'hover:bg-gray-50'}`}>
                                <LayoutGrid size={24} /> Carrossel
                            </button>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="font-semibold text-lg mb-4">Tom de Voz da IA</h3>
                        <div className="flex gap-4">
                            {['profissional', 'descontraido', 'luxo'].map(t => (
                                <label key={t} className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" name="tom" value={t} checked={tom === t} onChange={() => setTom(t)} className="w-4 h-4 text-blue-600" />
                                    <span className="capitalize text-gray-700">{t}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="text-center">
                {loading ? (
                    <div className="text-blue-600 animate-pulse font-medium text-lg flex justify-center items-center gap-2">
                        <span className="spinner w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin inline-block"></span>
                        {loading}
                    </div>
                ) : (
                    <button
                        onClick={() => handleGenerateCopy({ edits, formato, tom })}
                        className="bg-gray-900 text-white hover:bg-black font-bold py-4 px-12 rounded-xl text-lg transition-transform hover:scale-105"
                    >
                        Gerar Textos Estratégicos
                    </button>
                )}
            </div>
        </div>
    );
}

export function Step3Brand({ brand, saveBrand, handleGenerateImage, loading }) {
    const [b, setB] = useState(brand);

    const handleSubmit = (e) => {
        e.preventDefault();
        saveBrand(b); // Localstorage persistance
        handleGenerateImage();
    };

    return (
        <div className="max-w-md mx-auto py-8">
            <div className="text-center mb-8">
                <div className="bg-purple-100 p-4 rounded-full inline-block text-purple-600 mb-4">
                    <PaintBucket size={32} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Sua Marca</h2>
                <p className="text-gray-500 mt-2">Vamos aplicar suas cores e contato na arte final.</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome Corretor / Imobiliária</label>
                    <input required type="text" value={b.nomeCorretor || ''} onChange={e => setB({ ...b, nomeCorretor: e.target.value })} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Telefone (WhatsApp)</label>
                    <input required type="text" value={b.telefone || ''} onChange={e => setB({ ...b, telefone: e.target.value })} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Cor Primária</label>
                        <div className="flex items-center gap-2">
                            <input type="color" value={b.corPrimaria || '#2563eb'} onChange={e => setB({ ...b, corPrimaria: e.target.value })} className="h-10 w-10 border-0 p-0 rounded-lg cursor-pointer" />
                            <span className="text-xs text-gray-500 uppercase">{b.corPrimaria}</span>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Cor Secundária</label>
                        <div className="flex items-center gap-2">
                            <input type="color" value={b.corSecundaria || '#1e40af'} onChange={e => setB({ ...b, corSecundaria: e.target.value })} className="h-10 w-10 border-0 p-0 rounded-lg cursor-pointer" />
                            <span className="text-xs text-gray-500 uppercase">{b.corSecundaria}</span>
                        </div>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">URL da Logo (Opcional)</label>
                    <input type="url" value={b.logoUrl || ''} onChange={e => setB({ ...b, logoUrl: e.target.value })} placeholder="https://..." className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
                </div>

                {loading ? (
                    <div className="mt-4 text-center text-purple-600 animate-pulse font-medium flex justify-center items-center gap-2">
                        <span className="spinner w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin inline-block"></span>
                        {loading}
                    </div>
                ) : (
                    <button type="submit" className="w-full bg-purple-600 text-white font-bold py-4 rounded-xl mt-4 hover:bg-purple-700 transition">
                        Gerar Arte Final
                    </button>
                )}
            </form>
        </div>
    );
}

export function Step4Result({ finalImage, carrosselImages, copyData, setStep, resetFlow, propertyData }) {
    const [slideIdx, setSlideIdx] = useState(0);
    const isCarrossel = !!carrosselImages;
    const images = isCarrossel ? carrosselImages : (finalImage ? [finalImage] : []);
    const currentImage = images[slideIdx] || finalImage;

    const handleShareZap = () => {
        const textMsg = encodeURIComponent(`*${copyData.headline}*\n\n${copyData.body}\n\n${copyData.hashtags}\n\nConheça: ${(propertyData && propertyData.originalUrl) ? propertyData.originalUrl : ''}`);
        window.open(`https://api.whatsapp.com/send?text=${textMsg}`, '_blank');
    };

    const copyToClipboard = () => {
        const text = `${copyData.headline}\n\n${copyData.body}\n\n${copyData.hashtags}`;
        navigator.clipboard.writeText(text);
        alert('Cópia enviada para a área de transferência!');
    };

    return (
        <div className="max-w-6xl mx-auto py-4">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-extrabold text-gray-900">Tudo Pronto! 🎉</h2>
                <p className="text-gray-500 mt-2 text-lg">Seu post criativo e otimizado acabou de sair do forno.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-10 items-start">
                {/* Preview da Imagem */}
                <div className="bg-gray-100 rounded-3xl p-4 flex flex-col items-center border border-gray-200 shadow-inner">
                    {currentImage ? (
                        <img src={currentImage} alt="Arte Gerada" className="rounded-2xl max-h-[560px] object-contain shadow-lg w-full" />
                    ) : (
                        <Skeleton />
                    )}

                    {/* Navegação de Slides do Carrossel */}
                    {isCarrossel && images.length > 1 && (
                        <div className="flex items-center gap-4 mt-4">
                            <button
                                onClick={() => setSlideIdx(i => Math.max(0, i - 1))}
                                disabled={slideIdx === 0}
                                className="px-4 py-2 bg-white border rounded-lg disabled:opacity-30 font-bold hover:bg-gray-50"
                            >← Anterior</button>
                            <span className="text-gray-500 text-sm font-medium">
                                {slideIdx + 1} / {images.length}
                            </span>
                            <button
                                onClick={() => setSlideIdx(i => Math.min(images.length - 1, i + 1))}
                                disabled={slideIdx === images.length - 1}
                                className="px-4 py-2 bg-white border rounded-lg disabled:opacity-30 font-bold hover:bg-gray-50"
                            >Próximo →</button>
                        </div>
                    )}

                    <div className="mt-4 flex gap-3 w-full justify-center flex-wrap">
                        <a
                            href={currentImage}
                            download={isCarrossel ? `slide-${slideIdx + 1}.png` : 'post-imovel.png'}
                            className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full font-bold hover:scale-105 transition"
                        >
                            <Download size={20} /> {isCarrossel ? `Baixar Slide ${slideIdx + 1}` : 'Baixar Arte'}
                        </a>
                        <button onClick={handleShareZap} className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full font-bold hover:scale-105 transition">
                            <Share2 size={20} /> WhatsApp
                        </button>
                    </div>
                </div>

                {/* Copy / Legenda */}
                <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 relative">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <Image className="text-blue-500" /> Legenda para o Instagram
                    </h3>

                    <div className="bg-gray-50 p-6 rounded-xl text-gray-800 text-base leading-relaxed whitespace-pre-wrap border border-gray-200 h-[400px] overflow-y-auto">
                        <span className="font-bold text-lg block mb-2">{copyData?.headline}</span>
                        <span className="block mb-4">{copyData?.body}</span>
                        <span className="block mt-4 text-blue-600 font-medium">{copyData?.hashtags}</span>
                    </div>

                    <button onClick={copyToClipboard} className="mt-4 w-full py-4 bg-blue-50 text-blue-600 font-bold rounded-xl border border-blue-200 hover:bg-blue-100 transition">
                        Copiar Legenda
                    </button>
                </div>
            </div>

            {/* Ações de navegação */}
            <div className="mt-12 flex justify-center gap-6 border-t pt-8">
                <button onClick={() => setStep(2)} className="text-gray-500 font-semibold hover:text-gray-900 transition underline underline-offset-4">
                    Refazer Copy/Textos
                </button>
                <button onClick={resetFlow} className="text-blue-600 font-semibold hover:text-blue-800 transition underline underline-offset-4">
                    Começar Outro Imóvel
                </button>
            </div>
        </div>
    );
}
