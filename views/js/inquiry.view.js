// View: manages DOM updates and visual feedback for the property inquiry form.
const InquiryView = {
    getElements() {
        const form = document.getElementById("propertyInquiryForm");
        const fullName = document.getElementById("fullName");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const budget = document.getElementById("budget");
        const propertyType = document.getElementById("propertyType");
        const contactConsent = document.getElementById("contactConsent");
        const formStatus = document.getElementById("formStatus");
        const purposeOptions = document.querySelectorAll('input[name="purpose"]');
        const currentYear = document.getElementById("currentYear");

        return {
            form,
            fields: [fullName, email, phone, budget, propertyType, contactConsent],
            purposeOptions,
            formStatus,
            currentYear
        };
    },

    getSelectedPurpose() {
        return document.querySelector('input[name="purpose"]:checked');
    },

    showError(field, message) {
        field.classList.add("input-error");
        field.classList.remove("input-valid");

        const errorElement = document.getElementById(field.id + "Error");
        if (errorElement) {
            errorElement.textContent = message;
        }
    },

    clearError(field) {
        field.classList.remove("input-error");

        const errorElement = document.getElementById(field.id + "Error");
        if (errorElement) {
            errorElement.textContent = "";
        }
    },

    setPurposeError(message) {
        const errorElement = document.getElementById("purposeError");
        if (errorElement) {
            errorElement.textContent = message;
        }
    },

    setFieldFocused(field, isFocused) {
        field.classList.toggle("field-focused", isFocused);
    },

    setStatus(formStatus, message, isSuccess) {
        if (!formStatus) {
            return;
        }

        formStatus.textContent = message;
        formStatus.className = isSuccess ? "form-status success" : "form-status failure";
    },

    showAlert(message) {
        alert(message);
    },

    resetForm(form, fields) {
        form.reset();

        fields.forEach((field) => {
            field.classList.remove("input-error", "field-focused");
            const errorElement = document.getElementById(field.id + "Error");
            if (errorElement) {
                errorElement.textContent = "";
            }
        });

        this.setPurposeError("");
    },

    setCurrentYear(yearElement, year) {
        if (yearElement) {
            yearElement.textContent = year;
        }
    }
};
