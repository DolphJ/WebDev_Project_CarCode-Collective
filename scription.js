(() => {
	function initializeContactForm() {
		const form = document.getElementById("contact-form");
		const inquiryReason = document.getElementById("inquiry-reason");
		const messageField = document.getElementById("message-field");
		const message = document.getElementById("message");

		// This script can also be loaded on pages without the contact form.
		if (!form || !inquiryReason || !messageField || !message) return;

		const updateMessageField = () => {
			const showMessage = inquiryReason.value !== "";
			messageField.hidden = !showMessage;
			message.required = showMessage;
		};

		inquiryReason.addEventListener("change", updateMessageField);
		form.addEventListener("submit", (event) => {
			event.preventDefault();
			alert("You have successfully submitted the form!");
			form.reset();
			updateMessageField();
		});

		updateMessageField();
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initializeContactForm, { once: true });
	} else {
		initializeContactForm();
	}
})();
