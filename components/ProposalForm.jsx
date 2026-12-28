const fields = [
  { name: "name", type: "text", label: "Full Name *", autoComplete: "name" },
  {
    name: "email",
    type: "email",
    label: "Email Address *",
    autoComplete: "email",
  },
  { name: "phone", type: "tel", label: "Phone No. *", autoComplete: "tel" },
];

export default function ProposalForm({ selectedPlan }) {
  return (
    <div
      className="gform_wrapper gform-theme gform-theme--foundation gform-theme--framework gform-theme--orbital form-section__inner_wrapper"
      id="gform_wrapper_7"
    >
      <form
        className="form-section__inner"
        id="gform_7"
        aria-label="Get a Free Quote"
        method="post"
        action="#"
      >
        {selectedPlan && (
          <div
            role="status"
            style={{
              color: "#edf5ff",
              fontSize: "16px",
              fontWeight: 600,
              marginBottom: "12px",
            }}
          >
            Selected: {selectedPlan}
            <input type="hidden" name="package" value={selectedPlan} />
          </div>
        )}
        <div className="gform-body gform_body">
          <div className="gform_fields top_label">
            {fields.map(({ name, type, label, autoComplete }) => (
              <div
                key={name}
                className={`gfield gfield--width-full hidden_label ${name}`}
              >
                <div className={`ginput_container ginput_container_${type}`}>
                  <input
                    name={name}
                    type={type}
                    className="large"
                    placeholder={label}
                    aria-label={label.slice(0, -2)}
                    autoComplete={autoComplete}
                    required
                  />
                </div>
              </div>
            ))}
            <div className="gfield gfield--width-full message hidden_label js-auto-expand">
              <div className="ginput_container ginput_container_textarea">
                <textarea
                  name="message"
                  className="textarea medium"
                  rows={5}
                  required
                  aria-label="Project description"
                  placeholder="To help us understand better, enter a brief description about your project."
                />
              </div>
            </div>
          </div>
        </div>
        <div className="gform-footer gform_footer top_label">
          <button className="gform_button button" type="submit">
            Submit Now
          </button>
        </div>
      </form>
    </div>
  );
}
