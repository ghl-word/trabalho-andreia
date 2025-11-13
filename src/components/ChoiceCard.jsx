import React from 'react';

export default function ChoiceCard({ titulo, emoji, small }) {
  return (
    <div className={`choice-card ${small ? 'small' : ''}`}>
      <div className="emoji" aria-hidden>{emoji}</div>
      <div className="title">{titulo}</div>
    </div>
  )
}
