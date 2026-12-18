(() => {
    const caption = document.getElementById("social-caption");
    const status = document.getElementById("social-post-status");
    const copyButton = document.getElementById("copy-post-caption");
    const shareButton = document.getElementById("share-post");
    const whatsappLink = document.getElementById("share-whatsapp");
    const facebookLink = document.getElementById("share-facebook");
    const linkedinLink = document.getElementById("share-linkedin");

    if (!caption || !status || !copyButton || !shareButton || !whatsappLink || !facebookLink || !linkedinLink) {
        console.error("The social post page is missing required caption, status, or share controls.");
        return;
    }

    const shareUrl = "https://evolvetechlabs.cloud/php-bootcamp-social-post.html";
    const captionText = caption.innerText.trim();
    const shareText = `${captionText}\n\n${shareUrl}`;

    whatsappLink.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    facebookLink.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
    linkedinLink.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;

    if (navigator.share) {
        shareButton.hidden = false;
    }

    copyButton.addEventListener("click", async () => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(captionText);
            } else {
                const temporaryInput = document.createElement("textarea");
                temporaryInput.value = captionText;
                temporaryInput.setAttribute("readonly", "");
                temporaryInput.style.position = "fixed";
                temporaryInput.style.opacity = "0";
                document.body.appendChild(temporaryInput);
                temporaryInput.select();
                let copied = false;
                try {
                    copied = document.execCommand("copy");
                } finally {
                    temporaryInput.remove();
                }

                if (!copied) {
                    throw new Error("The browser did not allow copying to the clipboard.");
                }
            }

            status.textContent = "Caption copied. Paste it into your social media post.";
        } catch (error) {
            console.error("Could not copy the social post caption.", error);
            status.textContent = "Could not copy the caption. Select the text above and copy it manually.";
        }
    });

    shareButton.addEventListener("click", async () => {
        try {
            await navigator.share({
                title: "PHP & Full-Stack Web Development Bootcamp",
                text: captionText,
                url: shareUrl
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                console.error("Could not share the social post.", error);
                status.textContent = "Could not open the share dialog. Use one of the social network links below.";
            }
        }
    });
})();
