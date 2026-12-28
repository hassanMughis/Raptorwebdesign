export default function ContactForm() {
  return (
    <div
      className="gf_browser_gecko gform_wrapper gform-theme gform-theme--foundation gform-theme--framework gform-theme--orbital"
      data-form-index="0"
      data-form-theme="orbital"
      id="gform_wrapper_4"
    >
      <div className="gform_anchor" id="gf_4" tabIndex="-1" />
      <div className="gform_heading">
        <p className="gform_required_legend">
          {'"'}
          <span className="gfield_required gfield_required_asterisk">
            {"*"}
          </span>
          {'" indicates required fields'}
        </p>
      </div>
      <form action="#" data-formid="4" id="gform_4" noValidate>
        {" "}
        <div
          className="akismet-fields-container gf_invisible"
          data-prefix="ak_"
          style={{ display: "none " }}
        >
          <label>
            {"Δ"}
            <textarea
              cols="45"
              maxLength="100"
              name="ak_hp_textarea"
              rows="8"
            />
          </label>
        </div>
        <div className="gform-body gform_body">
          <div
            className="gform_fields top_label form_sublabel_below description_below validation_below"
            data-column-layout="fill"
            id="gform_fields_4"
          >
            <div
              className="gfield gfield--type-honeypot gform_validation_container field_sublabel_below gfield--has-description field_description_below field_validation_below gfield_visibility_visible"
              id="field_4_9727"
            >
              <label
                className="gfield_label gform-field-label"
                htmlFor="input_4_9727"
                id="gfield_label_4_9727"
              >
                <span className="gform-field-label__text">{"Name"}</span>
              </label>
              <div className="ginput_container">
                <input
                  autoComplete="new-password"
                  id="input_4_9727"
                  name="input_9727"
                  type="text"
                />
              </div>
              <div
                className="gfield_description"
                id="gfield_description_4_9727"
              >
                {
                  "This field is for validation purposes and should be left unchanged."
                }
              </div>
            </div>
            <div
              className="gfield gfield--type-text name gfield_contains_required field_sublabel_below gfield--no-description field_description_below hidden_label field_validation_below gfield_visibility_visible"
              data-field-span="12"
              data-group-id="4908f24b"
              id="field_4_1"
            >
              <label
                className="gfield_label gform-field-label"
                htmlFor="input_4_1"
                id="gfield_label_4_1"
              >
                <span className="gform-field-label__text">{"Name"}</span>
                <span className="gfield_required">
                  <span className="gfield_required gfield_required_asterisk">
                    {"*"}
                  </span>
                </span>
              </label>
              <div
                className="ginput_container ginput_container_text"
                data-text-counter-max="500"
                data-text-counter-template="{current} of {max} max characters"
              >
                <input
                  aria-invalid="false"
                  aria-required="true"
                  className="large"
                  id="input_4_1"
                  maxLength="500"
                  name="input_1"
                  placeholder="Name*"
                  type="text"
                />
              </div>
            </div>
            <div
              className="gfield gfield--type-text gfield--width-full company gfield_contains_required field_sublabel_below gfield--no-description field_description_below hidden_label field_validation_below gfield_visibility_visible"
              data-field-span="12"
              data-group-id="2cbc1e34"
              id="field_4_3"
            >
              <label
                className="gfield_label gform-field-label"
                htmlFor="input_4_3"
                id="gfield_label_4_3"
              >
                <span className="gform-field-label__text">
                  {"Company Name"}
                </span>
                <span className="gfield_required">
                  <span className="gfield_required gfield_required_asterisk">
                    {"*"}
                  </span>
                </span>
              </label>
              <div
                className="ginput_container ginput_container_text"
                data-text-counter-max="500"
                data-text-counter-template="{current} of {max} max characters"
              >
                <input
                  aria-invalid="false"
                  aria-required="true"
                  className="large"
                  id="input_4_3"
                  maxLength="500"
                  name="input_3"
                  placeholder="Company Name*"
                  type="text"
                />
              </div>
            </div>
            <div
              className="gfield gfield--type-email gfield--width-full email gfield_contains_required field_sublabel_below gfield--no-description field_description_below hidden_label field_validation_below gfield_visibility_visible"
              data-field-span="12"
              data-group-id="0669bc11"
              id="field_4_4"
            >
              <label
                className="gfield_label gform-field-label"
                htmlFor="input_4_4"
                id="gfield_label_4_4"
              >
                <span className="gform-field-label__text">{"Email"}</span>
                <span className="gfield_required">
                  <span className="gfield_required gfield_required_asterisk">
                    {"*"}
                  </span>
                </span>
              </label>
              <div className="ginput_container ginput_container_email">
                <input
                  aria-invalid="false"
                  aria-required="true"
                  className="large"
                  id="input_4_4"
                  maxLength="500"
                  name="input_4"
                  placeholder="Email*"
                  type="email"
                />
              </div>
            </div>
            <div
              className="gfield gfield--type-phone gfield--phone-format-international gfield--width-full phone gfield_contains_required field_sublabel_below gfield--no-description field_description_below hidden_label field_validation_below gfield_visibility_visible"
              data-field-span="12"
              data-group-id="18d82695"
              id="field_4_5"
            >
              <label
                className="gfield_label gform-field-label"
                htmlFor="input_4_5"
                id="gfield_label_4_5"
              >
                <span className="gform-field-label__text">{"Phone"}</span>
                <span className="gfield_required">
                  <span className="gfield_required gfield_required_asterisk">
                    {"*"}
                  </span>
                </span>
              </label>
              <div className="ginput_container ginput_container_phone">
                <input
                  aria-invalid="false"
                  aria-required="true"
                  className="large"
                  id="input_4_5"
                  maxLength="500"
                  name="input_5"
                  placeholder="Phone*"
                  type="tel"
                />
              </div>
            </div>
            <div
              className="gfield gfield--type-textarea gfield--width-full message gfield_contains_required field_sublabel_below gfield--no-description field_description_below hidden_label field_validation_below gfield_visibility_visible"
              data-field-span="12"
              data-group-id="ea8379a2"
              id="field_4_6"
            >
              <label
                className="gfield_label gform-field-label"
                htmlFor="input_4_6"
                id="gfield_label_4_6"
              >
                <span className="gform-field-label__text">
                  {"Your Message"}
                </span>
                <span className="gfield_required">
                  <span className="gfield_required gfield_required_asterisk">
                    {"*"}
                  </span>
                </span>
              </label>
              <div
                className="ginput_container ginput_container_textarea"
                data-text-counter-max="500"
                data-text-counter-template="{current} of {max} max characters"
              >
                <textarea
                  aria-invalid="false"
                  aria-required="true"
                  className="textarea medium"
                  cols="50"
                  id="input_4_6"
                  maxLength="500"
                  name="input_6"
                  placeholder="Your Message*"
                  rows="10"
                />
              </div>
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-utm_source gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9701"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-utm_medium gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9702"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-utm_campaign gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9703"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-utm_term gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9704"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-utm_content gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9705"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-utm_id gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9706"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-utm_source_platform gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9707"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-utm_creative_format gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9708"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-utm_marketing_tactic gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9709"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-gclid gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9710"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-gbraid gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9711"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-wbraid gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9712"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-fbclid gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9713"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-msclkid gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9714"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-ttclid gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9715"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-li_fat_id gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9716"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-referrer gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9717"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-first_referrer gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9718"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-current_page gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9719"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-oppref gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9720"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-landing_page gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9721"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-attribution_referrer gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9722"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-attribution_source gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9723"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-attribution_basis gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9724"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-tracking_status gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9725"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
            <div
              className="gfield gfield--type-hidden ds-gf-utm-tracker-native ds-gf-utm-key-storage_mode gform_hidden field_sublabel_below gfield--no-description field_description_below field_validation_below gfield_visibility_hidden"
              id="field_4_9726"
            >
              <div className="ginput_container ginput_container_text" />
            </div>
          </div>
        </div>
        <div className="gform-footer gform_footer top_label">
          {" "}
          <button
            className="gform_button button"
            data-submission-type="submit"
            id="gform_submit_button_4"
            type="submit"
          >
            {"Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}
