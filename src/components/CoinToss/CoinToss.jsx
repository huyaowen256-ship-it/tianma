import React, { useState, useEffect } from 'react';
import { getHexagramFromLines } from '../../utils/divination';
import '../../styles/global.css';

/**
 * 铜钱起卦组件
 * 模拟抛掷三枚铜钱，六次成卦
 */
const CoinToss = ({ onComplete }) => {
    const [lines, setLines] = useState([]); // 存储6个爻的值 (6,7,8,9)
    const [tossing, setTossing] = useState(false);
    const [coins, setCoins] = useState([3, 3, 3]); // 初始状态 (3=阳/字, 2=阴/花)
    const [finished, setFinished] = useState(false);
    const [showRevealBtn, setShowRevealBtn] = useState(false); // New state for manual reveal

    /**
     * 抛掷铜钱
     */
    const handleToss = () => {
        if (tossing || finished) return;

        setTossing(true);

        // 模拟投掷动画时间
        setTimeout(() => {
            // 生成3个随机值 (3=字/阳, 2=花/阴)
            const newCoins = [
                Math.random() > 0.5 ? 3 : 2,
                Math.random() > 0.5 ? 3 : 2,
                Math.random() > 0.5 ? 3 : 2
            ];
            setCoins(newCoins);

            // 计算总和
            // 6 (2+2+2) -> 老阴 (变阳)
            // 7 (2+2+3) -> 少阳 (不变)
            // 8 (2+3+3) -> 少阴 (不变)
            // 9 (3+3+3) -> 老阳 (变阴)
            const sum = newCoins.reduce((a, b) => a + b, 0);

            setLines(prev => {
                const newLines = [...prev, sum];
                if (newLines.length === 6) {
                    setFinished(true);
                    // Show reveal button after a short delay to let user see the last coin
                    setTimeout(() => setShowRevealBtn(true), 500);
                }
                return newLines;
            });
            setTossing(false);

        }, 1000); // 略微延长以确保动画完全结束
    };

    /**
     * 手动触发完成起卦
     */
    const handleReveal = () => {
        const result = getHexagramFromLines(lines);
        if (onComplete) {
            onComplete(result);
        }
    };

    // 渲染爻线预览 (从下往上)
    const renderLine = (val, index) => {
        // 6->老阴(阴), 7->少阳(阳), 8->少阴(阴), 9->老阳(阳)
        const isYang = val % 2 !== 0;
        const isChanging = val === 6 || val === 9; // 变爻

        return (
            <div key={index} className={`yao-line ${isYang ? 'yao-yang' : 'yao-yin'} ${isChanging ? 'yao-changing' : ''}`}>
                {/* 变爻标记可以在CSS中添加伪元素 */}
            </div>
        );
    };

    // 占位爻线 (未生成的)
    const emptySlots = 6 - lines.length;

    return (
        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>

            {/* 卦象预览区域 */}
            <div className="hexagram-preview">
                {/* 已生成的爻 */}
                {lines.map((val, idx) => renderLine(val, idx))}

                {/* 占位符 */}
                {Array.from({ length: emptySlots }).map((_, idx) => (
                    <div key={`empty-${idx}`} className="yao-line" style={{ opacity: 0.3 }}></div>
                ))}
            </div>

            {/* 铜钱区域 */}
            <div className="coin-container">
                {coins.map((val, idx) => (
                    <div key={idx} className={`coin ${tossing ? 'tossing' : ''}`}>
                        <div className="coin-face coin-front" style={{ transform: val === 3 ? 'rotateY(0deg)' : 'rotateY(180deg)' }}>乾隆<br />通宝</div>
                        <div className="coin-face coin-back" style={{ transform: val === 3 ? 'rotateY(-180deg)' : 'rotateY(0deg)' }}></div>
                    </div>
                ))}
            </div>

            {/* 操作提示/按钮 */}
            <div style={{ minHeight: '60px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div className="font-title color-primary" style={{ fontSize: '1.2rem', marginBottom: '16px' }}>
                    {finished ? '卦象已成' :
                        tossing ? '诚心祈祷...' :
                            lines.length === 0 ? '点击铜钱起卦 (共6次)' :
                                `第 ${lines.length + 1} 爻 (共6爻)`}
                </div>

                {!finished && !tossing && (
                    <button
                        onClick={handleToss}
                        className="btn-primary"
                        style={{ padding: '8px 32px', fontSize: '1.1rem' }}
                    >
                        {lines.length === 0 ? '开始起卦' : '掷铜钱'}
                    </button>
                )}

                {showRevealBtn && (
                    <button
                        onClick={handleReveal}
                        className="btn-primary"
                        style={{ padding: '8px 32px', fontSize: '1.1rem', backgroundColor: 'var(--color-gold)', borderColor: 'var(--color-gold)' }}
                    >
                        解读天机
                    </button>
                )}
            </div>
        </div>
    );
};

export default CoinToss;
