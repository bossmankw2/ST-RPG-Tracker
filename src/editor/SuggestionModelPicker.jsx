import React, { useState } from 'react';
import styles from './PromptEditor.module.css';

export default function SuggestionModelPicker({ info, value, trackerModel, disabled, onRefresh, onChange }) {
  const [enteringId, setEnteringId] = useState(false);
  const listed = info?.models?.some(model => model.value === value);
  const manual = info?.canSelectFieldModel && (enteringId || (value && !listed));
  const defaultModel = trackerModel || info?.currentModel;
  return (
    <div className={styles.modelPicker}>
      <label>
        Suggestion model
        <select
          aria-label="Suggestion model"
          value={manual ? 'manual' : value ? `id:${value}` : ''}
          disabled={disabled || !info?.canSelectFieldModel}
          onFocus={onRefresh}
          onChange={event => {
            const choice = event.target.value;
            setEnteringId(choice === 'manual');
            if (choice !== 'manual') onChange(choice.slice(3));
          }}
        >
          <option value="">{defaultModel ? `Use tracker model (${defaultModel})` : 'Use tracker model'}</option>
          {info?.canSelectFieldModel && info.models.map(model => (
            <option key={model.value} value={`id:${model.value}`}>{model.label}</option>
          ))}
          {info?.canSelectFieldModel && <option value="manual">Enter model ID…</option>}
        </select>
      </label>
      {manual && (
        <label>
          Model ID
          <input
            type="text"
            aria-label="Model ID"
            autoComplete="off"
            spellCheck={false}
            value={value}
            disabled={disabled}
            onChange={event => onChange(event.target.value)}
            placeholder="Model ID for this connection"
          />
        </label>
      )}
      {info && typeof info.canSelectFieldModel !== 'boolean' && (
        <small>Reload SillyTavern to finish loading the updated model picker.</small>
      )}
      {info?.canSelectFieldModel === false && <small>This connection uses its configured model for suggestions.</small>}
    </div>
  );
}
