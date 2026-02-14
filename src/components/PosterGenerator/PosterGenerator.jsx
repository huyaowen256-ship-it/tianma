import React, { forwardRef } from 'react';
import HexagramVisual from '../HexagramVisual/HexagramVisual';
import '../../styles/global.css';

const PosterGenerator = forwardRef(({ data, mode, input }, ref) => {
    if (!data) return null;

    const isLingqian = mode !== 'yijing';
    const dateStr = new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: 0, height: 0, overflow: 'hidden' }}>
            <div ref={ref} style={{
                width: '1080px',
                height: '1920px',
                backgroundColor: '#F9F4E8',
                backgroundImage: `
                    radial-gradient(ellipse 400px 120px at -5% 10%, rgba(201, 52, 52, 0.06) 0%, transparent 70%),
                    radial-gradient(ellipse 350px 100px at 105% 15%, rgba(212, 175, 55, 0.05) 0%, transparent 70%),
                    radial-gradient(ellipse 450px 140px at -10% 85%, rgba(201, 52, 52, 0.04) 0%, transparent 70%),
                    radial-gradient(ellipse 320px 100px at 110% 90%, rgba(212, 175, 55, 0.04) 0%, transparent 70%),
                    url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`,
                padding: '100px 80px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: '#2B2B2B',
                fontFamily: '"Kaiti SC", "STKaiti", serif',
                position: 'relative',
                boxSizing: 'border-box'
            }}>

                {/* 1. 装饰边框 */}
                <div style={{
                    position: 'absolute',
                    top: '40px', left: '40px', right: '40px', bottom: '40px',
                    border: '4px double #D4AF37',
                    borderRadius: '40px',
                    pointerEvents: 'none'
                }} />

                {/* 2. 顶部Header */}
                <div style={{ textAlign: 'center', width: '100%', paddingBottom: '40px', borderBottom: '2px solid #D4AF37' }}>
                    <div style={{
                        fontSize: '100px',
                        color: '#C93434',
                        fontFamily: '"LiSu", cursive',
                        marginBottom: '20px'
                    }}>
                        天马开运
                    </div>
                    <div style={{ fontSize: '36px', color: '#8C7853', letterSpacing: '0.2em' }}>
                        {dateStr}
                    </div>
                </div>

                {/* 3. 核心内容区 */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%' }}>

                    {/* 小标题 */}
                    <div style={{
                        fontSize: '50px',
                        color: '#C93434',
                        marginBottom: '60px',
                        backgroundColor: 'rgba(201, 52, 52, 0.08)',
                        padding: '10px 40px',
                        borderRadius: '50px',
                        fontFamily: '"LiSu", cursive'
                    }}>
                        {isLingqian ? (data.level || '运势') : '· 易经六十四卦 ·'}
                    </div>

                    {isLingqian ? (
                        // 灵签布局 - 真签样式
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            {/* 真签造型 */}
                            <div style={{
                                width: '180px',
                                minHeight: '600px',
                                background: 'linear-gradient(90deg, #D0C090 0%, #E8D8B0 25%, #F0E4C0 50%, #E8D8B0 75%, #D0C090 100%)',
                                borderRadius: '20px 20px 10px 10px',
                                boxShadow: '6px 6px 20px rgba(0,0,0,0.12), -2px -2px 6px rgba(255,255,255,0.2), inset 0 0 30px rgba(200,180,140,0.3)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                paddingBottom: '40px',
                                overflow: 'hidden',
                                marginBottom: '80px'
                            }}>
                                {/* 红色签头 */}
                                <div style={{
                                    width: '100%',
                                    height: '100px',
                                    background: 'linear-gradient(180deg, #D04040 0%, #C93434 50%, #B02828 100%)',
                                    borderRadius: '20px 20px 0 0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 6px 12px rgba(201,52,52,0.2)'
                                }}>
                                    <span style={{
                                        fontSize: '36px',
                                        fontWeight: 'bold',
                                        color: 'rgba(255, 215, 0, 0.85)',
                                        letterSpacing: '4px',
                                        textShadow: '0 2px 4px rgba(0,0,0,0.2)'
                                    }}>
                                        {data.number ? `第${data.number}签` : '灵签'}
                                    </span>
                                </div>
                                {/* 签身文字 */}
                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '16px',
                                    padding: '32px 0'
                                }}>
                                    {data.title.split('').map((char, i) => (
                                        <span key={i} style={{
                                            fontSize: '100px',
                                            fontWeight: 'bold',
                                            color: '#2B2B2B',
                                            fontFamily: '"LiSu", cursive',
                                            lineHeight: '1.2'
                                        }}>
                                            {char}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* 签诗竖排 - 手动模拟 (兼容 html2canvas) */}
                            <div style={{ display: 'flex', gap: '60px', flexDirection: 'row-reverse' }}>
                                {data.poem.map((line, i) => (
                                    <div key={i} style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '20px', // 字间距
                                        alignItems: 'center',
                                        color: '#595959',
                                        fontFamily: '"Kaiti SC", "STKaiti", serif',
                                        fontSize: '72px',
                                        lineHeight: '1',
                                        fontWeight: 'bold'
                                    }}>
                                        {line.split('').map((char, j) => (
                                            <span key={j}>{char}</span>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        // 易经布局
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{ transform: 'scale(2.5)', marginBottom: '100px' }}>
                                <HexagramVisual symbol={data.symbol} size="large" color="#C93434" />
                            </div>

                            <div style={{
                                fontSize: '140px',
                                fontFamily: '"LiSu", cursive',
                                color: '#2B2B2B',
                                marginBottom: '60px'
                            }}>
                                {data.name}
                            </div>

                            <div style={{ fontSize: '50px', color: '#595959', maxWidth: '800px', textAlign: 'center', lineHeight: '1.6' }}>
                                {data.image}
                            </div>
                        </div>
                    )}

                    {/* 底部解读区域 */}
                    <div style={{
                        marginTop: '100px',
                        width: '900px',
                        backgroundColor: 'rgba(255, 255, 255, 0.7)',
                        borderRadius: '20px',
                        padding: '50px',
                        border: '1px solid #E6DCCD'
                    }}>
                        {input && (
                            <div style={{ fontSize: '36px', color: '#8C8C8C', marginBottom: '30px', textAlign: 'center', borderBottom: '1px solid #ccc', paddingBottom: '20px' }}>
                                所求：{input}
                            </div>
                        )}

                        <div style={{ fontSize: '42px', lineHeight: '1.8', textAlign: 'justify', color: '#2B2B2B' }}>
                            <span style={{ color: '#C93434', fontWeight: 'bold' }}>【解曰】</span>
                            {isLingqian ? data.interpretation : data.interpretation}
                        </div>

                        {!isLingqian && (
                            <div style={{ marginTop: '30px', fontSize: '42px', lineHeight: '1.8', color: '#8C7853' }}>
                                <span style={{ fontWeight: 'bold' }}>【指引】</span>
                                {data.advice}
                            </div>
                        )}
                    </div>

                </div>

                {/* 4. 底部Footer */}
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '40px' }}>
                    <div style={{ fontSize: '32px', color: '#8C8C8C', letterSpacing: '4px' }}>
                        扫描二维码 · 开启你的运势
                    </div>
                    <div style={{
                        width: '160px', height: '160px',
                        border: '2px solid #D4AF37',
                        marginTop: '30px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        backgroundColor: 'white'
                    }}>
                        <span style={{ fontSize: '24px', color: '#ccc' }}>QR</span>
                    </div>
                </div>

            </div>
        </div>
    );
});

export default PosterGenerator;
