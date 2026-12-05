import { useContext, useEffect, useState } from 'react';
import { SurveyContext } from '../SurveyContext';
import { QUESTION_TYPES } from '../surveyReducer';
import styles from '../StudentWork.module.css';

export function QuestionItem({ question }) {
  const { state, dispatch } = useContext(SurveyContext);
  const isEditing = state.ui.editingQuestionId === question.id;
  const [workingText, setWorkingText] = useState(question.question);
  const [optionEdits, setOptionEdits] = useState(question.options || []);
  const [newOption, setNewOption] = useState('');

  useEffect(() => {
    setWorkingText(question.question);
    setOptionEdits(question.options || []);
  }, [question.question, question.options]);

  const formatQuestionType = (type) => {
    return type
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('-');
  };

  const handleEdit = () => {
    setWorkingText(question.question);
    setOptionEdits(question.options || []);

    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: { questionId: question.id },
    });
  };

  const handleCancel = () => {
    setWorkingText(question.question);
    setOptionEdits(question.options || []);
    setNewOption('');

    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: { questionId: null },
    });
  };

  const handleSave = () => {
    if (!workingText.trim()) return;

    dispatch({
      type: 'UPDATE_QUESTION_TEXT',
      payload: {
        id: question.id,
        newText: workingText.trim(),
      },
    });

    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: { questionId: null },
    });
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this question?'
    );

    if (confirmed) {
      dispatch({
        type: 'DELETE_QUESTION',
        payload: { id: question.id },
      });
    }
  };

  const handleAddOption = () => {
    if (!newOption.trim()) return;

    dispatch({
      type: 'ADD_OPTION_TO_QUESTION',
      payload: {
        questionId: question.id,
        optionText: newOption.trim(),
      },
    });

    setNewOption('');
  };

  const handleUpdateOption = (index) => {
    if (!optionEdits[index]?.trim()) return;

    dispatch({
      type: 'UPDATE_OPTION_TEXT',
      payload: {
        questionId: question.id,
        optionIndex: index,
        newText: optionEdits[index].trim(),
      },
    });
  };

  const handleDeleteOption = (index) => {
    if (question.options.length <= 2) return;

    dispatch({
      type: 'DELETE_OPTION_FROM_QUESTION',
      payload: {
        questionId: question.id,
        optionIndex: index,
      },
    });
  };

  return (
    <div className={styles['question-item']}>
      <div className={styles['question-header']}>
        <span className={styles['question-type']}>
          Question Type: {formatQuestionType(question.type)}       
        </span>
                
        <div className={styles['question-actions']}>
               
          <button
            type="button"
            className={styles['edit-btn']}
            onClick={isEditing ? handleCancel : handleEdit}
          >
            {isEditing ? 'Cancel' : 'Edit'} 
          </button>
                    
          <button
            type="button"
            className={styles['delete-btn']}
            onClick={handleDelete}
          >
            Delete           
          </button>
           
        </div>
      </div>
            
      <div className={styles['question-content']}>
        {isEditing ? (
          <div>
                  
            <input
              type="text"
              value={workingText}
              onChange={(e) => setWorkingText(e.target.value)}
            />
                        
            <button
              type="button"
              onClick={handleSave}
              disabled={!workingText.trim()}
              className={styles['save-btn']}
            >
              Save             
            </button>
                        
            <button
              type="button"
              onClick={handleCancel}
              className={styles['cancel-btn']}
            >
              Cancel             
            </button>
                 
          </div>
        ) : (
          <h3>{question.question}</h3>
        )}
         
      </div>
            
      {question.type === QUESTION_TYPES.MULTIPLE_CHOICE && (
        <div className={styles['options-section']}>
          <h4>Answer Options:</h4>
                    
          <ul>
                 
            {question.options.map((option, index) => (
              <li key={index} className={styles['option-item']}>
                           
                {isEditing ? (
                  <>
                                   
                    <input
                      type="text"
                      value={optionEdits[index] ?? option}
                      onChange={(e) => {
                        const updated = [...optionEdits];
                        updated[index] = e.target.value;
                        setOptionEdits(updated);
                      }}
                    />
                                        
                    <button
                      type="button"
                      onClick={() => handleUpdateOption(index)}
                      disabled={!optionEdits[index]?.trim()}
                      className={styles['save-btn']}
                    >
                      Save                     
                    </button>
                                        
                    <button
                      type="button"
                      onClick={() => handleDeleteOption(index)}
                      disabled={question.options.length <= 2}
                      className={styles['delete-btn']}
                    >
                      Delete                     
                    </button>
                                 
                  </>
                ) : (
                  <span className={styles['option-text']}>{option}</span>
                )}
                         
              </li>
            ))}
               
          </ul>
                    
          {isEditing && (
            <div className={styles['add-option-row']}>
                   
              <input
                type="text"
                value={newOption}
                onChange={(e) => setNewOption(e.target.value)}
                placeholder="Add new option..."
                className={styles['option-input']}
              />
                            
              <button
                type="button"
                onClick={handleAddOption}
                disabled={!newOption.trim()}
                className={styles['add-option-btn']}
              >
                + Add Option               
              </button>
                   
            </div>
          )}
        </div>
      )}
    </div>
  );
}
