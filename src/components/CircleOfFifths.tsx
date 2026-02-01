import React from 'react';
import { Key, KeyMode, NoteName } from '../types/music';
import { CIRCLE_OF_FIFTHS } from '../utils/constants';
import { createKey, getRelatedKeys, noteToSemitone } from '../utils/musicTheory';
import './CircleOfFifths.css';

interface CircleOfFifthsProps {
  selectedKey: Key;
  onKeyChange: (key: Key) => void;
}

export const CircleOfFifths: React.FC<CircleOfFifthsProps> = ({ selectedKey, onKeyChange }) => {
  const centerX = 200;
  const centerY = 200;
  const outerRadius = 170;
  const innerRadius = 110;
  const textOuterRadius = 140;
  const textInnerRadius = 85;

  const relatedKeys = getRelatedKeys(selectedKey);

  const isSelected = (note: NoteName, mode: KeyMode): boolean => {
    return noteToSemitone(selectedKey.root) === noteToSemitone(note) && selectedKey.mode === mode;
  };

  const isRelative = (note: NoteName, mode: KeyMode): boolean => {
    return noteToSemitone(relatedKeys.relative.root) === noteToSemitone(note) && relatedKeys.relative.mode === mode;
  };

  const isDominant = (note: NoteName): boolean => {
    return noteToSemitone(relatedKeys.dominant.root) === noteToSemitone(note);
  };

  const isSubdominant = (note: NoteName): boolean => {
    return noteToSemitone(relatedKeys.subdominant.root) === noteToSemitone(note);
  };

  const getSliceClass = (note: NoteName, mode: KeyMode): string => {
    if (isSelected(note, mode)) return 'slice selected';
    if (isRelative(note, mode)) return 'slice relative';
    if (mode === selectedKey.mode) {
      if (isDominant(note)) return 'slice dominant';
      if (isSubdominant(note)) return 'slice subdominant';
    }
    return 'slice';
  };

  const createSlicePath = (startAngle: number, endAngle: number, innerR: number, outerR: number): string => {
    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = (endAngle * Math.PI) / 180;

    const x1 = centerX + outerR * Math.cos(startAngleRad);
    const y1 = centerY + outerR * Math.sin(startAngleRad);
    const x2 = centerX + outerR * Math.cos(endAngleRad);
    const y2 = centerY + outerR * Math.sin(endAngleRad);
    const x3 = centerX + innerR * Math.cos(endAngleRad);
    const y3 = centerY + innerR * Math.sin(endAngleRad);
    const x4 = centerX + innerR * Math.cos(startAngleRad);
    const y4 = centerY + innerR * Math.sin(startAngleRad);

    return `M ${x1} ${y1} A ${outerR} ${outerR} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 0 0 ${x4} ${y4} Z`;
  };

  const getTextPosition = (angle: number, radius: number) => {
    const angleRad = (angle * Math.PI) / 180;
    return {
      x: centerX + radius * Math.cos(angleRad),
      y: centerY + radius * Math.sin(angleRad),
    };
  };

  return (
    <div className="circle-of-fifths">
      <h2>五度圈 Circle of Fifths</h2>
      <div className="legend">
        <span className="legend-item selected">当前调性</span>
        <span className="legend-item relative">关系调</span>
        <span className="legend-item dominant">属调 (V)</span>
        <span className="legend-item subdominant">下属调 (IV)</span>
      </div>
      <svg viewBox="0 0 400 400" className="circle-svg">
        {/* Background circles */}
        <circle cx={centerX} cy={centerY} r={outerRadius} className="bg-circle outer" />
        <circle cx={centerX} cy={centerY} r={innerRadius} className="bg-circle inner" />

        {/* Slices for major keys (outer) */}
        {CIRCLE_OF_FIFTHS.map((pos, index) => {
          const startAngle = pos.angle - 15;
          const endAngle = pos.angle + 15;
          return (
            <g key={`major-${index}`}>
              <path
                d={createSlicePath(startAngle, endAngle, innerRadius + 2, outerRadius)}
                className={getSliceClass(pos.major, 'major')}
                onClick={() => onKeyChange(createKey(pos.major, 'major'))}
              />
              <text
                {...getTextPosition(pos.angle, textOuterRadius)}
                className="key-label major-label"
                onClick={() => onKeyChange(createKey(pos.major, 'major'))}
              >
                {pos.major}
              </text>
            </g>
          );
        })}

        {/* Slices for minor keys (inner) */}
        {CIRCLE_OF_FIFTHS.map((pos, index) => {
          const startAngle = pos.angle - 15;
          const endAngle = pos.angle + 15;
          return (
            <g key={`minor-${index}`}>
              <path
                d={createSlicePath(startAngle, endAngle, 40, innerRadius - 2)}
                className={getSliceClass(pos.minor, 'minor')}
                onClick={() => onKeyChange(createKey(pos.minor, 'minor'))}
              />
              <text
                {...getTextPosition(pos.angle, textInnerRadius)}
                className="key-label minor-label"
                onClick={() => onKeyChange(createKey(pos.minor, 'minor'))}
              >
                {pos.minor}m
              </text>
            </g>
          );
        })}

        {/* Center circle */}
        <circle cx={centerX} cy={centerY} r={38} className="center-circle" />
        <text x={centerX} y={centerY + 6} className="center-text">
          {selectedKey.displayName}
        </text>
      </svg>
    </div>
  );
};
