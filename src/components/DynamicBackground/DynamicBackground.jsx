import React, { useEffect, useState, useMemo } from 'react';
import { TaijiSymbol, BaguaGlyph, getRandomGuaSymbol } from './BaguaSymbols';
import { getMultipleYijingTexts } from './yijingTexts';
import './DynamicBackground.css';

const DynamicBackground = () => {
    const [isMobile, setIsMobile] = useState(false);
    const [rippleActive, setRippleActive] = useState(false);

    // 检测移动端
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // 生成卦象流光粒子
    const guaParticles = useMemo(() => {
        const count = isMobile ? 32 : 64;
        return Array.from({ length: count }, (_, i) => ({
            id: i,
            lines: getRandomGuaSymbol(),
            delay: Math.random() * 20,
            duration: 15 + Math.random() * 10,
            startX: Math.random() * 100,
            startY: Math.random() < 0.5 ? -10 : 110,
            direction: Math.random() < 0.5 ? 1 : -1,
        }));
    }, [isMobile]);

    // 易经文字滚动
    const yijingTexts = useMemo(() => getMultipleYijingTexts(10), []);

    // 监听占卜事件，触发波纹
    useEffect(() => {
        const handleDivination = () => {
            setRippleActive(true);
            setTimeout(() => setRippleActive(false), 3000);
        };

        window.addEventListener('divination-start', handleDivination);
        return () => window.removeEventListener('divination-start', handleDivination);
    }, []);

    return (
        <div className="dynamic-background">
            {/* 太极八卦旋转层 */}
            <div className="taiji-container">
                <div className="taiji-wrapper">
                    <TaijiSymbol size={isMobile ? 250 : 360} className="taiji-symbol" />
                </div>

                {/* 八卦环 */}
                <div className="bagua-ring">
                    {[
                        { name: '乾', lines: [1, 1, 1], angle: 0 },
                        { name: '兑', lines: [0, 1, 1], angle: 45 },
                        { name: '离', lines: [1, 0, 1], angle: 90 },
                        { name: '震', lines: [0, 0, 1], angle: 135 },
                        { name: '巽', lines: [1, 1, 0], angle: 180 },
                        { name: '坎', lines: [0, 1, 0], angle: 225 },
                        { name: '艮', lines: [1, 0, 0], angle: 270 },
                        { name: '坤', lines: [0, 0, 0], angle: 315 },
                    ].map((gua) => (
                        <div
                            key={gua.name}
                            className="bagua-item"
                            style={{
                                '--angle': `${gua.angle}deg`,
                                '--counter-angle': `${-gua.angle}deg`,
                            }}
                        >
                            <div className="bagua-content">
                                <BaguaGlyph lines={gua.lines} size={isMobile ? 24 : 32} />
                                <div className="bagua-name">{gua.name}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 卦象流光层 */}
            <div className="gua-particles-container">
                {guaParticles.map((particle) => (
                    <div
                        key={particle.id}
                        className="gua-particle"
                        style={{
                            '--delay': `${particle.delay}s`,
                            '--duration': `${particle.duration}s`,
                            '--start-x': `${particle.startX}%`,
                            '--start-y': `${particle.startY}%`,
                            '--direction': particle.direction,
                        }}
                    >
                        <BaguaGlyph lines={particle.lines} size={isMobile ? 18 : 24} />
                    </div>
                ))}
            </div>

            {/* 易经文字滚动层 */}
            <div className="yijing-text-scroll">
                <div className="yijing-text-column yijing-text-left">
                    {[...yijingTexts.slice(0, 5), ...yijingTexts.slice(0, 5)].map((text, i) => (
                        <div key={i} className="yijing-text-item">
                            {text}
                        </div>
                    ))}
                </div>
                <div className="yijing-text-column yijing-text-right">
                    {[...yijingTexts.slice(5, 10), ...yijingTexts.slice(5, 10)].map((text, i) => (
                        <div key={i} className="yijing-text-item">
                            {text}
                        </div>
                    ))}
                </div>
            </div>

            {/* 水墨波纹层 */}
            {rippleActive && (
                <div className="ink-ripple-container">
                    <div className="ink-ripple ripple-1"></div>
                    <div className="ink-ripple ripple-2"></div>
                    <div className="ink-ripple ripple-3"></div>
                </div>
            )}
        </div>
    );
};

export default DynamicBackground;
