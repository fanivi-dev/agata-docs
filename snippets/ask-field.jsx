/** Home's question field. It opens the header's search, whose last result asks
 * the docs assistant: the host gives pages no field of their own. */
export const AskField = ({ question, action = 'Ask' }) => (
  <button
    type="button"
    className="ag-ask"
    aria-haspopup="dialog"
    onClick={() => {
      const search = document.querySelector('#search-bar-entry');
      if (search) search.click();
      else window.dispatchEvent(new Event('docs7-open-search'));
    }}
  >
    <span className="ag-ask-mark" aria-hidden="true" />
    <span className="ag-ask-question">{question}</span>
    <span className="ag-ask-send">{action}</span>
  </button>
);
