function InterviewQuestion({ question, answer }) {
  return (
    <div className="interview-question">
      <p className="interview-question__label">
        Вопрос
      </p>

      <h3 className="interview-question__title">
        {question}
      </h3>

      <p className="interview-question__label">
        Ответ
      </p>

      <p className="interview-question__answer">
        {answer}
      </p>
    </div>
  );
}

export default InterviewQuestion;