import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../../styles/global.css';
import CoinToss from '../CoinToss/CoinToss';

// 调整竹签位置以适应 140px 宽的签筒 (Center ~70px)
const STICKS = [
    { left: 30, height: 110, rotate: -12 },
    { left: 45, height: 100, rotate: -6 },
    { left: 66, height: 120, rotate: 0 },  //C (Center 70 - 4)
    { left: 85, height: 105, rotate: 5 },
    { left: 100, height: 95, rotate: 10 },
    { left: 40, height: 90, rotate: -3 },
    { left: 90, height: 92, rotate: 8 },
];

const RitualPage = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [progress, setProgress] = useState(0);
    const [hint, setHint] = useState('静心凝神...');
    const [isShaking, setIsShaking] = useState(false);
    const [flyOut, setFlyOut] = useState(false);

    useEffect(() => {
        if (!state) {
            navigate('/');
        }
    }, [state, navigate]);

    const isYijing = state?.mode === 'yijing';

    useEffect(() => {
        // 如果是易经模式，不需要自动进度条
        if (isYijing) return;

        // 0.3秒后开始摇签
        const startTimer = setTimeout(() => setIsShaking(true), 300);

        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    return 100;
                }
                return prev + 2; // 约2.5秒完成
            });
        }, 50);

        return () => {
            clearTimeout(startTimer);
            clearInterval(timer);
        };
    }, [isYijing]);

    useEffect(() => {
        if (isYijing) return; // 易经模式不处理自动跳转

        if (progress > 20 && progress < 50) setHint('默念心愿...');
        if (progress >= 50 && progress < 80) setHint('静心三息...');
        if (progress >= 80 && progress < 95) setHint('祈求指引...');
        if (progress >= 95) {
            setHint('签已出...');
            setIsShaking(false);
            if (!flyOut) setFlyOut(true);
        }

        if (progress === 100) {
            setTimeout(() => {
                navigate('/result', { state: { ...state } });
            }, 800);
        }
    }, [progress, navigate, state, flyOut, isYijing]);

    // 处理铜钱起卦完成
    const handleCoinTossComplete = (result) => {
        // 播放完成音效? (可选)
        navigate('/result', {
            state: {
                mode: 'yijing',
                input: state.input, // 保持用户输入
                hexagramResult: result // 传递计算好的卦象
            }
        });
    };

    return (
        <div className="container festive-bg" style={{ justifyContent: 'center', alignItems: 'center', height: '100vh', textAlign: 'center', position: 'relative' }}>

            {/* Back Button */}
            <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 100 }}>
                <button onClick={() => navigate('/')} style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-ink-light)',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                }}>
                    ← 返回
                </button>
            </div>

            {/* 喜庆光效装饰 */}
            <div className="festive-glow" style={{ top: '10%', right: '-20px', animationDelay: '0s' }}></div>
            <div className="festive-glow" style={{ bottom: '15%', left: '-30px', animationDelay: '3s' }}></div>

            {/* 仪式动画容器 */}
            <div style={{ marginBottom: '48px', height: '260px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                {isYijing ? (
                    // 易经模式：铜钱起卦
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{
                            fontSize: '1.5rem',
                            color: 'var(--color-primary)',
                            marginBottom: '20px',
                            fontWeight: 'bold',
                            textShadow: '0 2px 4px rgba(255,255,255,0.5)'
                        }}>
                            {state.input ? `问：${state.input}` : '诚心问道'}
                        </div>
                        <CoinToss onComplete={handleCoinTossComplete} />
                    </div>
                ) : (
                    // 灵签模式：真实签筒
                    <div className={`qiantong ${isShaking ? 'shake-anim' : ''}`}>
                        {/* 竹签们 */}
                        {STICKS.map((stick, i) => (
                            <div
                                key={i}
                                className={`bamboo-stick ${i === 2 ? 'bamboo-stick-active' : ''} ${flyOut && i === 2 ? 'stick-fly-out' : (isShaking ? 'stick-bounce' : '')}`}
                                style={{
                                    left: `${stick.left}px`,
                                    height: `${stick.height}px`,
                                    bottom: `${175 + (stick.height > 100 ? 5 : 15)}px`, // 调整高度适应新签筒
                                    '--stick-rotate': `${stick.rotate}deg`,
                                    transform: `rotate(${stick.rotate}deg)`,
                                    animationDelay: `${i * 0.05}s`
                                }}
                            />
                        ))}
                        {/* 签筒口（遮住签的下半部分） */}
                        <div className="qiantong-rim"></div>
                        {/* 签筒身 */}
                        <div className="qiantong-body"></div>
                    </div>
                )}
            </div>

            {/* 提示文案 - 仅灵签模式显示进度的提示，易经模式由CoinToss内部控制提示 */}
            {!isYijing && (
                <>
                    <h2 className="fade-in font-title" style={{
                        fontSize: '1.8rem',
                        color: 'var(--color-primary)',
                        marginBottom: '24px',
                        letterSpacing: '4px'
                    }}>
                        {hint}
                    </h2>

                    {/* 进度条 */}
                    <div className="ritual-progress-bar">
                        <div className="ritual-progress-fill" style={{ width: `${progress}%` }}></div>
                    </div>
                </>
            )}

            {/* 底部文案 */}
            <p style={{ marginTop: '24px', color: 'var(--color-bronze)', fontSize: '0.9rem', fontFamily: 'var(--font-serif)' }}>
                {state?.input ? `所问：${state.input}` : '心诚则灵'}
            </p>
        </div>
    );
};

export default RitualPage;
