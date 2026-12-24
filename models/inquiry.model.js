// Model: holds validation patterns and pure validation rules for the property inquiry form.
const InquiryModel = {
    emailPattern: /^[^\s@]+@[^\s@]+\.[a-z]{2,3}$/,
    phonePattern: /^(?:(03\d{9})|(\+923\d{9}))$/,

    validateField(fieldId, rawValue, isChecked) {
        const value = typeof rawValue === "string" ? rawValue.trim() : "";

        if (fieldId === "fullName") {
            if (value === "") {
                return { valid: false, message: "Please enter your full name." };
            }
            if (value.length < 3) {
                return { valid: false, message: "Name must contain at least 3 characters." };
            }
        }

        if (fieldId === "email") {
            if (value === "") {
                return { valid: false, message: "Please enter your email address." };
            }
            if (!this.emailPattern.test(value)) {
                return { valid: false, message: "Enter a valid email, for example name@example.com." };
            }
        }

        if (fieldId === "phone") {
            if (value === "") {
                return { valid: false, message: "Please enter your mobile number." };
            }
            if (!this.phonePattern.test(value)) {
                return { valid: false, message: "Use 03XXXXXXXXX or +923XXXXXXXXX format." };
            }
        }

        if (fieldId === "budget") {
            if (value === "") {
                return { valid: false, message: "Please enter your estimated budget." };
            }

            const numericBudget = Number(value);

            if (!Number.isFinite(numericBudget)) {
                return { valid: false, message: "Budget must be a valid number." };
            }
            if (numericBudget < 1000000 || numericBudget > 1000000000) {
                return { valid: false, message: "Budget must be between PKR 1 million and 1 billion." };
            }
        }

        if (fieldId === "propertyType" && value === "") {
            return { valid: false, message: "Please select a property type." };
        }

        if (fieldId === "contactConsent" && !isChecked) {
            return { valid: false, message: "Please agree before submitting your enquiry." };
        }

        return { valid: true, message: "" };
    },

    validatePurpose(selectedPurpose) {
        if (!selectedPurpose) {
            return { valid: false, message: "Please select Buy, Rent or Sell." };
        }

        return { valid: true, message: "" };
    }
};
