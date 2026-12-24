// Controller: connects InquiryModel validation logic with InquiryView events and UI updates.
const InquiryController = {
    validateSingleField(field) {
        const result = InquiryModel.validateField(field.id, field.value, field.checked);

        if (!result.valid) {
            InquiryView.showError(field, result.message);
            return false;
        }

        InquiryView.clearError(field);
        return true;
    },

    validatePurposeGroup() {
        const selectedPurpose = InquiryView.getSelectedPurpose();
        const result = InquiryModel.validatePurpose(selectedPurpose);

        InquiryView.setPurposeError(result.message);
        return result.valid;
    },

    init() {
        const { form, fields, purposeOptions, formStatus, currentYear } = InquiryView.getElements();
        if (!form) {
            return;
        }

        fields.forEach((field) => {
            field.addEventListener("focus", () => {
                InquiryView.setFieldFocused(field, true);
            });

            field.addEventListener("blur", () => {
                InquiryView.setFieldFocused(field, false);
                this.validateSingleField(field);
            });

            field.addEventListener("change", () => {
                this.validateSingleField(field);
            });
        });

        purposeOptions.forEach((option) => {
            option.addEventListener("change", () => {
                this.validatePurposeGroup();
            });
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();

            let formIsValid = true;

            fields.forEach((field) => {
                if (!this.validateSingleField(field)) {
                    formIsValid = false;
                }
            });

            if (!this.validatePurposeGroup()) {
                formIsValid = false;
            }

            if (!formIsValid) {
                InquiryView.setStatus(
                    formStatus,
                    "Please correct the highlighted fields and submit again.",
                    false
                );
                InquiryView.showAlert(
                    "Your enquiry has not been submitted. Please check the highlighted fields."
                );
                return;
            }

            InquiryView.setStatus(
                formStatus,
                "Your enquiry has passed validation. Thank you for contacting Khizar Real Estate & Builders!",
                true
            );
            InquiryView.showAlert("Thank you! Your enquiry details are valid.");

            // Client-side assignment form: no data is sent to a server.
            InquiryView.resetForm(form, fields);
        });

        InquiryView.setCurrentYear(currentYear, new Date().getFullYear());
    }
};

document.addEventListener("DOMContentLoaded", () => {
    InquiryController.init();
});
