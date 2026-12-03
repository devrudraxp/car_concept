import React from 'react';

function FAQs() {
  return (
    <div className="container py-5">
      <h2>Frequently Asked Questions</h2>

      <div className="accordion mt-4" id="faq">
        {[
          'How can I explore available cars?',
          'Do you provide car insurance information?',
          'Can I contact your team for assistance?'
        ].map((question, i) => (
          <div className="accordion-item" key={i}>
            <h2 className="accordion-header">
              <button className="accordion-button collapsed"
                data-bs-toggle="collapse"
                data-bs-target={`#faq${i}`}>
                {question}
              </button>
            </h2>
            <div id={`faq${i}`} className="accordion-collapse collapse"
              data-bs-parent="#faq">
              <div className="accordion-body">
                Yes! Contact our team for more information.
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQs;