import React from 'react';

const StatsDisplay = ({ healthScore, level, progress }) => {
    return (
        <div className="stats-display">
            <h2>Health Score: {healthScore}</h2>
            <h3>Level: {level}</h3>
            <div className="progress-bar">
                <div style={{ width: `${progress}%`, backgroundColor: 'green', height: '20px' }} />
            </div>
            <p>Progress: {progress}%</p>
        </div>
    );
};

export default StatsDisplay;