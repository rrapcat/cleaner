// ==UserScript==
// @name         cleaner
// @namespace    http://tampermonkey.net/
// @version      1.0.1
// @description  improves user experience on different websites
// @author       rrapcat
// @match        https://eft.su/*
// @match        https://www.youtube.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==


(function() {
	"use strict";

	onDocumentStart();

	if (document.readyState === "loading") {
		document.addEventListener(
			"DOMContentLoaded", onDomReady, { once: true }
		);
	} else {
		onDomReady();
	}
})();


function onDocumentStart() {
	// Youtube: prevents videos from Watch Later playlist
	// to open in playlist mode
	if (/https:\/\/www.youtube.com/.test(window.location.href)) {
		removePlaylistFromYoutubeUrl();
	}
}


function onDomReady() {
	// EFT maps site which has rotating logo in the side menu
	if (/https:\/\/eft.su/.test(window.location.href)) {
		const observer = new MutationObserver(() => {
			destroyBlocks(
				"button[title=\"Свернуть меню\"]",
				"a[target=\"_blank\"]",
			);
		});

		observer.observe(document.body, {
			childList: true,
			subtree: true,
		});
	}
}


function destroyBlocks(...selectors) {
	const selector = selectors.join(",");
	const blocks = document.querySelectorAll(selector);

	if (blocks) {
		blocks.forEach(block => block.remove());
	} else {
		console.log("No blocks found by selector:", selector);
	}
}


function removePlaylistFromYoutubeUrl() {
	const url = window.location.href;
	const listStr = "&list=WL";

	if (url.includes(listStr)) {
		const newUrl = url.split(listStr)[0];
		window.location.replace(newUrl);
	}
}