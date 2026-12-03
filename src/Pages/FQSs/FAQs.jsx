import React from 'react';

function FAQs() {
  const questions = [
    'How can I explore available cars?',
    'Do you provide car insurance information?',
    'How can I contact your team?'
  ];

  return (
    <section className="section">
      <h1>FREQUENTLY ASKED QUESTIONS</h1>

      {questions.map((question, index) => (
        <details className="faq" key={index}>
          <summary>{question}</summary>
          <p>Please contact our team for more information.</p>
        </details>
      ))}
    </section>
  );
}

export default FAQs;