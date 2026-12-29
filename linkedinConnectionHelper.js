// ------------------ Configuration ------------------

// Minimum number of mutual connections required to show a connection suggestion
const MIN_MUTUAL_CONNECTIONS = 40;

// ------------------ Initial Styling and Cleanup ------------------

// Function to remove an element by its ID
function removeElementById(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.remove();
  }
}

// Function to remove an element by its query selector
function removeElementBySelector(selector) {
  const element = document.querySelector(selector);
  if (element) {
    element.remove();
  }
}

// Function to update element styles by its query selector
function updateElementStylesBySelector(selector, styles) {
  const element = document.querySelector(selector);
  if (element) {
    Object.assign(element.style, styles);
  }
}

// Remove unnecessary elements from the page
removeElementById('global-nav'); // Remove the navigation bar
removeElementBySelector('.scaffold-layout__sidebar'); // Remove the sidebar
updateElementStylesBySelector('.authentication-outlet', { padding: '0' }); // Remove padding
removeElementBySelector('.artdeco-card.mb4'); // Remove the grow/catch up bar
removeElementBySelector('.artdeco-card.mn-invitations-preview.mb4'); // Remove link invitations section

// Adjust layout for main content area
const layoutElement = document.querySelector('.scaffold-layout__row.scaffold-layout__content.scaffold-layout__content--sidebar-main.scaffold-layout__content--has-sidebar');
if (layoutElement) {
  layoutElement.classList.remove('scaffold-layout__row', 'scaffold-layout__content', 'scaffold-layout__content--sidebar-main', 'scaffold-layout__content--has-sidebar');
}

updateElementStylesBySelector('.scaffold-layout__inner.scaffold-layout-container.scaffold-layout-container--reflow', {
  margin: '0',
  width: '100%',
  maxWidth: '100%',
  boxSizing: 'border-box'
});

// ------------------ Utility Functions ------------------

// Function to remove all elements from a NodeList
function removeElements(elements) {
  elements.forEach(element => element.remove());
}

// Function to apply grid styling to lists
function styleGridLists(lists) {
  lists.forEach(list => {
    list.style.display = 'grid';
    list.style.gridTemplateColumns = 'repeat(8, 1fr)';
    list.style.gridTemplateRows = '1fr';
    list.style.gridAutoRows = 'auto';
  });
}

// Function to style modals to cover the entire viewport
function styleModals(modals) {
  modals.forEach(modal => {
    Object.assign(modal.style, {
      margin: '0',
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100%',
      maxWidth: '100%',
      boxSizing: 'border-box',
      display: 'flex', // Ensure it behaves like a container
      flexDirection: 'column' // Allow child elements like buttons to be placed correctly
    });
  });

  // Ensure the dismiss button is clickable
  const dismissButton = document.querySelector('button[aria-label="Dismiss"]');
  if (dismissButton) {
    dismissButton.style.pointerEvents = 'auto'; // Make sure it's not affected by pointer-events: none
  }
}

// Helper function to check if a value is numeric and greater than the specified threshold
function isNumericAndGreaterThan(value, threshold) {
  const number = parseInt(value, 10);
  return !isNaN(number) && number > threshold;
}

// Function to update and clean list items based on mutual connections
function updateAndCleanListItems() {
  const listItems = document.querySelectorAll('li');
  listItems.forEach(li => {
    const span = li.querySelector('span.member-insights__reason');
    if (span) {
      const textContent = span.textContent.trim();
      const match = textContent.match(/and (\d+) other mutual connections/);

      if (match) {
        const number = parseInt(match[1], 10);
        if (!isNaN(number)) {
          span.textContent = (number + 1).toString();
        }
      }

      if (!isNumericAndGreaterThan(span.textContent.trim(), MIN_MUTUAL_CONNECTIONS)) {
        li.remove();
      }
    } else {
      li.remove();
    }
  });
}

// Function to click all buttons with a specific class
function clickButtons() {
  const buttons = document.querySelectorAll('.artdeco-button.artdeco-button--muted.artdeco-button--1.artdeco-button--full.artdeco-button--secondary.ember-view.scaffold-finite-scroll__load-button');
  buttons.forEach(button => button.click());
}

// Function to remove discover-sections-list__item divs that don't contain specific text
function removeNonMatchingSections() {
  const targetText = 'People you may know based on your recent activity';
  const sections = document.querySelectorAll('div.discover-sections-list__item');
  
  sections.forEach(section => {
    const header = section.querySelector('div.discover-section-header h2');
    if (!header || !header.textContent.trim().includes(targetText)) {
      section.remove();
    }
  });
}

// ------------------ Initial Cleanup ------------------

// Perform initial cleanup of the page
removeElements(document.querySelectorAll('img'));
removeElements(document.querySelectorAll('div.EntityPhoto-circle-7-ghost-person.ivm-view-attr__ghost-entity.discover-entity-type-card__image-circle.discover-entity-type-card__image-circle--dash.Elevation-0dp'));
styleGridLists(document.querySelectorAll('ul.discover-fluid-entity-list.discover-fluid-entity-list--default-width-cards'));
styleModals(document.querySelectorAll('div.artdeco-modal.artdeco-modal--layer-default.discover-cohort-recommendations-modal'));
removeElements(document.querySelectorAll('div.ivm-image-view-model__circle-img.ivm-view-attr__ghost-icon.ghost-person.discover-entity-type-card__coverphoto.discover-entity-type-card__coverphoto--dash.discover-entity-type-card__coverphoto--people'));
removeElements(document.querySelectorAll('span.discover-person-card__occupation.t-14.t-black--light.t-normal'));
removeElements(document.querySelectorAll('a.app-aware-link.discover-entity-type-card__link.discover-entity-type-card__link--dash'));

// Remove non-matching sections
removeNonMatchingSections();

// Click buttons to load more content
clickButtons();

// ------------------ Mutation Observer for Dynamic Content ------------------

// Function to adjust modal styles
function adjustModalStyles() {
  // Select all modal overlay elements
  var modalOverlays = document.querySelectorAll('.artdeco-modal-overlay');

  modalOverlays.forEach(function(modalOverlay) {
    // Modify the overlay style to not overlay the main content
    modalOverlay.style.position = 'static';
    modalOverlay.style.backgroundColor = 'transparent';
    modalOverlay.style.zIndex = 'auto';
  });

  // Select all modal elements
  var modals = document.querySelectorAll('.artdeco-modal');

  modals.forEach(function(modal) {
    // Modify the modal style to be positioned relatively within the flow of the page
    modal.style.position = 'relative';
    modal.style.top = 'auto';
    modal.style.left = 'auto';
    modal.style.transform = 'none';
    modal.style.zIndex = 'auto';
    modal.style.margin = '20px auto'; // Add some margin to separate it from other content
  });

  // Restore body's overflow style to re-enable scrolling
  document.body.style.overflow = 'auto';
}

// Set up a MutationObserver to handle newly added elements
const observer = new MutationObserver(mutations => {
  mutations.forEach(mutation => {
    if (mutation.type === 'childList') {
      mutation.addedNodes.forEach(node => {
        if (node.tagName === 'IMG') {
          node.remove();
        } else if (node.tagName === 'DIV' && node.classList.contains('EntityPhoto-circle-7-ghost-person') && node.classList.contains('ivm-view-attr__ghost-entity') && node.classList.contains('discover-entity-type-card__image-circle') && node.classList.contains('discover-entity-type-card__image-circle--dash') && node.classList.contains('Elevation-0dp')) {
          node.remove();
        } else if (node.tagName === 'UL' && node.classList.contains('discover-fluid-entity-list') && node.classList.contains('discover-fluid-entity-list--default-width-cards')) {
          styleGridLists([node]);
        } else if (node.tagName === 'DIV' && node.classList.contains('artdeco-modal') && node.classList.contains('artdeco-modal--layer-default') && node.classList.contains('discover-cohort-recommendations-modal')) {
          styleModals([node]);
        } else if (node.tagName === 'DIV' && node.classList.contains('ivm-image-view-model__circle-img') && node.classList.contains('ivm-view-attr__ghost-icon') && node.classList.contains('ghost-person') && node.classList.contains('discover-entity-type-card__coverphoto') && node.classList.contains('discover-entity-type-card__coverphoto--dash') && node.classList.contains('discover-entity-type-card__coverphoto--people')) {
          node.remove();
        } else if (node.tagName === 'SPAN' && node.classList.contains('member-insights__reason') && node.classList.contains('t-12') && node.classList.contains('t-black--light') && node.classList.contains('t-normal')) {
          updateAndCleanListItems();
        } else if (node.tagName === 'SPAN' && node.classList.contains('discover-person-card__occupation') && node.classList.contains('t-14') && node.classList.contains('t-black--light') && node.classList.contains('t-normal')) {
          node.remove();
        } else if (node.tagName === 'A' && node.classList.contains('app-aware-link') && node.classList.contains('discover-entity-type-card__link') && node.classList.contains('discover-entity-type-card__link--dash')) {
          node.remove();
        } else if (node.tagName === 'LI') {
          updateAndCleanListItems();
        } else if (node.tagName === 'BUTTON' && node.classList.contains('artdeco-button') && node.classList.contains('artdeco-button--muted') && node.classList.contains('artdeco-button--1') && node.classList.contains('artdeco-button--full') && node.classList.contains('artdeco-button--secondary') && node.classList.contains('ember-view') && node.classList.contains('scaffold-finite-scroll__load-button')) {
          clickButtons();
        } else if (node.tagName === 'DIV' && node.classList.contains('discover-sections-list__item')) {
          removeNonMatchingSections();
        } else if (node.classList && (node.classList.contains('artdeco-modal-overlay') || node.classList.contains('artdeco-modal'))) {
          adjustModalStyles();
        }
      });
    }
  });
});

// Observe changes to the document body
observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Initial adjustment in case the modal is already present
adjustModalStyles();

// ------------------ Initial Button Click to Load Connections ------------------

// Click the button to load connections based on recent activity
const recentActivityButton = document.querySelector('.discover-sections-list__item .discover-section-header button');
if (recentActivityButton) {
  recentActivityButton.click();
}
