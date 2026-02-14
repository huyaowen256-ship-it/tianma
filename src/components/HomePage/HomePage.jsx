import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/global.css';

const HomePage = () => {
    const [input, setInput] = useState('');
    const navigate = useNavigate();

    const handleStart = (mode) => {
        navigate('/ritual', { state: { mode, input } });
    };

    return (
        <div className="container festive-bg" style={{ justifyContent: 'center', alignItems: 'center', height: '100vh' }}>

            {/* 喜庆光效 */}
            <div className="festive-glow" style={{ top: '8%', left: '-30px', animationDelay: '0s' }}></div>
            <div className="festive-glow" style={{ bottom: '12%', right: '-20px', animationDelay: '2.5s' }}></div>

            {/* Logo区域 */}
            <div className="text-center fade-in" style={{ marginBottom: '40px' }}>
                <div style={{
                    width: '120px',
                    height: '120px',
                    margin: '0 auto 20px',
                    border: '3px solid var(--color-primary)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2.8rem',
                    fontWeight: 'bold',
                    color: 'var(--color-primary)',
                    fontFamily: 'var(--font-title)',
                    boxShadow: '0 0 20px rgba(201, 52, 52, 0.15), inset 0 0 15px rgba(201, 52, 52, 0.05)',
                    backgroundColor: 'rgba(255, 247, 227, 0.8)',
                    position: 'relative'
                }}>
                    天马
                    {/* 外圈装饰 */}
                    <div style={{
                        position: 'absolute',
                        top: '-6px', left: '-6px', right: '-6px', bottom: '-6px',
                        border: '1px dashed rgba(201, 52, 52, 0.25)',
                        borderRadius: '50%'
                    }}></div>
                </div>
                <h1 className="font-title" style={{
                    fontSize: '2.5rem',
                    marginBottom: '10px',
                    color: 'var(--color-primary)',
                    letterSpacing: '6px'
                }}>
                    天马开运
                </h1>
                <p className="font-serif" style={{ color: 'var(--color-bronze)', fontSize: '1rem', letterSpacing: '2px' }}>
                    心诚则灵 · 指点迷津
                </p>
            </div>

            {/* 输入区域 */}
            <div className="fade-in" style={{ width: '100%', maxWidth: '300px', marginBottom: '30px', animationDelay: '0.2s' }}>
                <input
                    type="text"
                    placeholder="默念所求之事 (选填)"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '13px 16px',
                        fontSize: '1rem',
                        border: '1.5px solid var(--color-gold)',
                        borderRadius: '8px',
                        backgroundColor: 'rgba(255, 255, 255, 0.7)',
                        backdropFilter: 'blur(8px)',
                        outline: 'none',
                        textAlign: 'center',
                        fontFamily: 'var(--font-serif)',
                        color: 'var(--color-ink)',
                        transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                    }}
                    onFocus={(e) => {
                        e.target.style.borderColor = 'var(--color-primary)';
                        e.target.style.boxShadow = '0 0 12px rgba(201, 52, 52, 0.1)';
                    }}
                    onBlur={(e) => {
                        e.target.style.borderColor = 'var(--color-gold)';
                        e.target.style.boxShadow = 'none';
                    }}
                />
            </div>

            {/* 操作按钮组 */}
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', maxWidth: '260px', animationDelay: '0.4s' }}>

                <button
                    className="btn-ink"
                    onClick={() => handleStart('lingqian')}
                >
                    一键抽签
                </button>

                <button
                    className="btn-outline"
                    onClick={() => handleStart('daily')}
                    style={{ borderColor: 'var(--color-bronze)', color: 'var(--color-ink)' }}
                >
                    测今日运势
                </button>

                <button
                    className="btn-outline"
                    onClick={() => handleStart('yijing')}
                    disabled={!input.trim()}
                    style={{
                        opacity: input.trim() ? 1 : 0.45,
                        cursor: input.trim() ? 'pointer' : 'not-allowed'
                    }}
                >
                    起卦问事
                </button>
                {!input.trim() && <div style={{ fontSize: '0.8rem', color: 'var(--color-ink-lighter)', textAlign: 'center' }}>此处输入问题后方可起卦</div>}

            </div>

            <div style={{ position: 'absolute', bottom: '20px', fontSize: '0.8rem', color: 'var(--color-ink-lighter)', letterSpacing: '1px' }}>
                天马开运 · V1.0
            </div>
        </div>
    );
};

export default HomePage;
