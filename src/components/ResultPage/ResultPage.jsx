import React, { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PosterGenerator from '../PosterGenerator/PosterGenerator';
import HexagramVisual from '../HexagramVisual/HexagramVisual';
import { drawLingqian, drawDailyLuck, castHexagram } from '../../utils/divination';
import { generatePoster } from '../../utils/poster';
import '../../styles/global.css';

/**
 * 真签组件 - 竹签造型展示签名
 */
const FortuneStick = ({ title, number }) => {
    // 过滤非汉字字符，确保竖排美观
    const chars = title ? title.split('').filter(c => !/[，。、]/.test(c)) : [];

    return (
        <div className="fortune-stick">
            <div className="fortune-stick-head">
                <span className="fortune-stick-number">{number || '第一签'}</span>
            </div>
            <div className="fortune-stick-chars">
                {chars.map((char, i) => (
                    <span key={i} className="fortune-stick-char" style={{ animationDelay: `${0.1 * i}s` }}>
                        {char}
                    </span>
                ))}
            </div>
        </div>
    );
};

const ResultPage = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [result, setResult] = useState(null);
    const posterRef = useRef(null);

    useEffect(() => {
        if (!state) {
            navigate('/');
            return;
        }

        let res;
        if (state.hexagramResult) {
            res = state.hexagramResult;
        } else if (state.mode === 'daily') {
            res = drawDailyLuck();
        } else if (state.mode === 'yijing') {
            res = castHexagram(state.input);
        } else {
            res = drawLingqian();
        }
        setResult(res);
    }, [state, navigate]);

    const handleDownload = async () => {
        if (posterRef.current) {
            const fileName = `天马开运-${state.mode === 'yijing' ? '卦象' : '灵签'}-${Date.now()}.png`;
            await generatePoster(posterRef.current, fileName);
        }
    };

    if (!result) return (
        <div className="container festive-bg" style={{ justifyContent: 'center', alignItems: 'center' }}>
            <div className="font-title" style={{ fontSize: '1.5rem', color: 'var(--color-ink-light)' }}>正在解读天机...</div>
        </div>
    );

    const isLingqian = state.mode !== 'yijing';

    return (
        <div className="container festive-bg" style={{
            minHeight: '100vh', // Changed from height: 100vh to allow scrolling
            overflowY: 'auto',   // Enable vertical scrolling
            padding: '16px 20px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column'
        }}>

            {/* 喜庆光效 */}
            <div className="festive-glow" style={{ top: '-10%', right: '-10%', animationDelay: '0s' }}></div>
            <div className="festive-glow" style={{ bottom: '-10%', left: '-10%', animationDelay: '2s' }}></div>

            {/* Header: Title Badge */}
            <div className="fade-in" style={{
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                marginBottom: '12px',
                zIndex: 10,
                width: '100%'
            }}>
                <div style={{
                    padding: '4px 16px',
                    background: 'rgba(201, 52, 52, 0.08)',
                    border: '1px solid rgba(201, 52, 52, 0.3)',
                    borderRadius: '20px',
                    color: 'var(--color-primary)',
                    fontWeight: 'bold',
                    fontSize: '0.9rem',
                    marginBottom: '12px'
                }}>
                    {state.mode === 'daily' ? '今日运势' : (state.mode === 'yijing' ? '易经问道' : '灵签指引')}
                </div>

                {state.input && (
                    <div className="font-serif" style={{
                        color: 'var(--color-ink)',
                        fontSize: '1rem',
                        border: '2px solid #C93434',
                        background: '#fff',
                        borderRadius: '12px',
                        padding: '8px 24px',
                        boxShadow: '0 4px 12px rgba(201, 52, 52, 0.15)',
                        position: 'relative',
                        marginTop: '8px',
                        minWidth: '200px',
                        textAlign: 'center'
                    }}>
                        <span style={{
                            position: 'absolute',
                            top: '-10px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            background: '#F9F4E8',
                            padding: '0 8px',
                            fontSize: '0.8rem',
                            color: '#C93434',
                            fontWeight: 'bold'
                        }}>所问之事</span>
                        {state.input}
                    </div>
                )}
            </div>

            {/* Main Content Area */}
            <div className="fade-in fade-in-delay-1" style={{
                flex: '1 0 auto', // Allow growing but basis auto
                display: 'flex',
                flexDirection: 'row', // 水平排列
                alignItems: 'center', // 垂直居中
                justifyContent: 'center',
                gap: '24px',
                width: '100%',
                maxWidth: '600px', // Increased max-width for better desktop view if needed
                margin: '0 auto',
                position: 'relative',
                paddingBottom: '40px' // Restore padding
            }}>

                {isLingqian ? (
                    <>
                        {/* 左侧：真签展示 */}
                        <div style={{ flexShrink: 0, paddingLeft: '10px' }}>
                            <FortuneStick
                                title={result.title}
                                number={result.number ? `第${result.number}签` : '灵签'}
                            />
                        </div>

                        {/* 右侧：详细信息 */}
                        <div style={{
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center', // 内容垂直居中
                            height: '100%',
                            gap: '16px' // 块间距
                        }}>

                            {/* 签等级标题 */}
                            <div>
                                <h2 className="font-title color-primary" style={{ fontSize: '1.8rem', marginBottom: '4px', lineHeight: 1.2 }}>
                                    {result.title}
                                </h2>
                                <span className="level-badge" style={{ fontSize: '0.8rem', padding: '2px 10px' }}>{result.level}</span>
                            </div>

                            {/* 签诗 - 竖排展示 */}
                            <div style={{
                                display: 'flex',
                                flexDirection: 'row-reverse', // 从右向左阅读 (DOM顺序: 左->右, row-reverse: 右->左)
                                justifyContent: 'center', // 居中
                                gap: '24px', // 增加列间距
                                minHeight: '220px', // 增加高度防止截断
                                alignItems: 'center'
                            }}>
                                {result.poem.map((line, i) => (
                                    <div key={i} className="font-serif" style={{
                                        writingMode: 'vertical-rl',
                                        fontSize: '1.25rem', // 加大字体
                                        fontWeight: 'bold',
                                        color: '#333',
                                        letterSpacing: '6px', // 增加字间距
                                        lineHeight: '1.6',
                                        borderLeft: i === 0 ? '1px dashed rgba(160, 140, 100, 0.4)' : 'none', // 虚线分隔
                                        paddingLeft: i === 0 ? '24px' : '0'
                                    }}>
                                        {line}
                                    </div>
                                ))}
                            </div>

                            {/* 解读区域 */}
                            <div style={{
                                backgroundColor: 'rgba(255,255,255,0.7)',
                                padding: '10px',
                                borderRadius: '8px',
                                borderLeft: '3px solid var(--color-primary)',
                                fontSize: '0.85rem',
                                lineHeight: '1.5',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                            }}>
                                <span className="color-primary font-bold">【解曰】</span>
                                <span className="color-ink-light font-serif">{result.interpretation}</span>
                            </div>

                            {/* 宜忌 - 紧凑网格 */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                                <div style={{
                                    background: 'rgba(74, 124, 89, 0.08)',
                                    borderRadius: '6px',
                                    padding: '6px 4px',
                                    textAlign: 'center',
                                    fontSize: '0.8rem'
                                }}>
                                    <span style={{ color: 'var(--color-success)', fontWeight: 'bold' }}>宜</span>
                                    <div style={{ color: 'var(--color-ink-light)', marginTop: '2px', fontSize: '0.75rem', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                                        {result.do.slice(0, 2).join(' ')}
                                    </div>
                                </div>
                                <div style={{
                                    background: 'rgba(201, 52, 52, 0.08)',
                                    borderRadius: '6px',
                                    padding: '6px 4px',
                                    textAlign: 'center',
                                    fontSize: '0.8rem'
                                }}>
                                    <span style={{ color: 'var(--color-error)', fontWeight: 'bold' }}>忌</span>
                                    <div style={{ color: 'var(--color-ink-light)', marginTop: '2px', fontSize: '0.75rem', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                                        {result.avoid.slice(0, 2).join(' ')}
                                    </div>
                                </div>
                            </div>

                        </div>
                    </>
                ) : (
                    // 易经模式 - 优化内容展示
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', padding: '0 20px', height: '100%', justifyContent: 'center' }}>
                        {/* 仪式感元数据 */}
                        <div style={{
                            display: 'flex',
                            gap: '12px',
                            fontSize: '0.8rem',
                            color: 'var(--color-ink-light)',
                            marginBottom: '16px',
                            fontFamily: 'var(--font-serif)',
                            opacity: 0.8
                        }}>
                            <span>{new Date().toLocaleDateString('zh-CN')}</span>
                            <span>•</span>
                            <span>农历{['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'][new Date().getFullYear() % 10]}年</span>
                            <span>•</span>
                            <span>{['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'][Math.floor((new Date().getHours() + 1) / 2) % 12]}时</span>
                        </div>

                        {/* 卦象图形 */}
                        <div style={{ marginBottom: '20px' }}>
                            <HexagramVisual symbol={result.symbol} size="large" color="var(--color-primary)" />
                        </div>

                        {/* 卦名与卦象 */}
                        <h2 className="font-title color-primary" style={{ fontSize: '2.2rem', marginBottom: '8px', letterSpacing: '2px' }}>{result.name}</h2>
                        <div className="color-gold" style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '24px', letterSpacing: '1px' }}>{result.image}</div>

                        {/* 卦象解读 - 分段展示 */}
                        <div className="font-serif" style={{
                            width: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px',
                            maxWidth: '540px',
                            lineHeight: '1.8'
                        }}>
                            {(() => {
                                // 解析interpretation，支持【】标记的分段
                                const text = result.interpretation || '';
                                const sections = [];

                                // 分段：【卦辞】、【彖曰】、【象曰】等
                                const regex = /【([^】]+)】([^【]*)/g;
                                let match;
                                let mainText = text;

                                while ((match = regex.exec(text)) !== null) {
                                    sections.push({
                                        title: match[1],
                                        content: match[2].trim()
                                    });
                                    mainText = mainText.replace(match[0], '');
                                }

                                // 主要解释文本
                                mainText = mainText.trim();

                                return (
                                    <>
                                        {/* 主要解释 */}
                                        {mainText && (
                                            <div style={{
                                                backgroundColor: 'rgba(255,255,255,0.7)',
                                                padding: '16px',
                                                borderRadius: '8px',
                                                fontSize: '1rem',
                                                color: 'var(--color-ink)',
                                                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                                                borderLeft: '4px solid var(--color-primary)'
                                            }}>
                                                {mainText}
                                            </div>
                                        )}

                                        {/* 卦辞、彖曰、象曰等分段内容 */}
                                        {sections.map((section, idx) => (
                                            <div key={idx} style={{
                                                backgroundColor: idx % 2 === 0 ? 'rgba(212,175,55,0.08)' : 'rgba(255,255,255,0.6)',
                                                padding: '12px 16px',
                                                borderRadius: '8px',
                                                fontSize: '0.95rem'
                                            }}>
                                                <div style={{
                                                    color: 'var(--color-primary)',
                                                    fontWeight: 'bold',
                                                    marginBottom: '6px',
                                                    fontSize: '0.9rem'
                                                }}>
                                                    【{section.title}】
                                                </div>
                                                <div style={{
                                                    color: 'var(--color-ink-light)',
                                                    paddingLeft: '8px'
                                                }}>
                                                    {section.content}
                                                </div>
                                            </div>
                                        ))}

                                        {/* 指引建议 */}
                                        <div style={{
                                            backgroundColor: 'rgba(201, 52, 52, 0.08)',
                                            padding: '14px 16px',
                                            borderRadius: '8px',
                                            marginTop: '8px',
                                            borderLeft: '4px solid var(--color-primary)'
                                        }}>
                                            <span className="color-primary font-bold" style={{ fontSize: '0.95rem' }}>【指引】</span>
                                            <div className="color-ink-light" style={{ marginTop: '6px', fontSize: '0.95rem' }}>{result.advice}</div>
                                        </div>
                                    </>
                                );
                            })()}
                        </div>
                    </div>
                )}
            </div>

            {/* Actions: Normal Flow (Not Fixed) to avoid alignment issues */}
            <div className="fade-in fade-in-delay-2" style={{
                width: '100%',
                maxWidth: '600px', // Match main content
                margin: '0 auto',
                display: 'flex',
                gap: '12px',
                zIndex: 20,
                padding: '20px 0',
                marginTop: 'auto' // Push to bottom if space is available
            }}>
                <button className="btn-ink" onClick={handleDownload} disabled={!result} style={{ flex: 1, padding: '12px 0', fontSize: '0.95rem' }}>
                    保存签文
                </button>
                <button className="btn-outline" onClick={() => navigate('/')} style={{ flex: 1, padding: '12px 0', fontSize: '0.95rem' }}>
                    返回
                </button>
            </div>

            {/* Hidden Poster Container */}
            <div style={{ position: 'fixed', top: 0, left: 0, width: 0, height: 0, overflow: 'hidden', zIndex: -1 }}>
                <PosterGenerator ref={posterRef} data={result} mode={state.mode} input={state.input} />
            </div>
        </div>
    );
};

export default ResultPage;
