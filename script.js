const entriesElement = document.querySelector('#entries');
const searchInput = document.querySelector('#search-input');
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const loadError = document.querySelector('#load-error');
const copyStatus = document.querySelector('#copy-status');
let entries = [];

function makeField(label, value, className = '') {
  const field = document.createElement('div');
  if (className) field.className = className;
  const fieldLabel = document.createElement('span');
  fieldLabel.className = 'field-label';
  fieldLabel.textContent = label;
  const fieldValue = document.createElement('span');
  fieldValue.className = 'field-value';
  fieldValue.textContent = value;
  field.append(fieldLabel, fieldValue);
  return { field, fieldValue };
}

function renderEntry(entry) {
  const card = document.createElement('article');
  card.className = 'entry';
  const top = document.createElement('div');
  top.className = 'entry-top';
  const username = document.createElement('div');
  username.className = 'discord-user';
  const avatar = document.createElement('span');
  avatar.className = 'avatar';
  avatar.setAttribute('aria-hidden', 'true');
  avatar.textContent = entry.discord_username.charAt(0).toUpperCase() || '?';
  const name = document.createElement('span');
  name.textContent = entry.discord_username;
  username.append(avatar, name);
  top.append(username);

  if (entry.is_placeholder) {
    const exampleTag = document.createElement('span');
    exampleTag.className = 'example-tag';
    exampleTag.textContent = 'EXAMPLE ONLY';
    top.append(exampleTag);
  }

  const fields = document.createElement('div');
  fields.className = 'entry-fields';
  const discord = makeField('Discord ID', '');
  const idRow = document.createElement('span');
  idRow.className = 'id-row';
  const idText = document.createElement('span');
  idText.className = 'id-value';
  idText.textContent = entry.discord_id;
  const copyButton = document.createElement('button');
  copyButton.type = 'button';
  copyButton.className = 'copy-btn';
  copyButton.setAttribute('aria-label', `Copy Discord ID ${entry.discord_id}`);
  copyButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 16 16"><rect x="5" y="5" width="9" height="9" rx="1.5"></rect><path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5"></path></svg><span>Copy</span>';
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(entry.discord_id);
      copyStatus.textContent = `Discord ID ${entry.discord_id} copied to clipboard.`;
      copyButton.querySelector('span').textContent = 'Copied';
      window.setTimeout(() => { copyButton.querySelector('span').textContent = 'Copy'; }, 1400);
    } catch (error) {
      copyStatus.textContent = 'Could not copy the ID. Select and copy it manually.';
    }
  });
  idRow.append(idText, copyButton);
  discord.fieldValue.append(idRow);
  fields.append(discord.field, makeField('Roblox username', entry.roblox_username).field, makeField('Date added', entry.date_added).field, makeField('Reason / note', entry.reason, 'reason').field);
  card.append(top, fields);

  if (entry.proof_folder) {
    const proofLink = document.createElement('a');
    proofLink.className = 'proof-link';
    proofLink.href = `https://github.com/Chomoru/scammer-watchlist/tree/main/${entry.proof_folder}`;
    proofLink.target = '_blank';
    proofLink.rel = 'noopener noreferrer';
    proofLink.textContent = 'Open proof folder';
    card.append(proofLink);
  }

  return card;
}

function render() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const matchingEntries = entries.filter((entry) => [entry.discord_username, entry.discord_id, entry.roblox_username, entry.reason, entry.date_added]
    .some((value) => value.toLocaleLowerCase().includes(query)));
  entriesElement.replaceChildren(...matchingEntries.map(renderEntry));
  resultCount.textContent = `${matchingEntries.length} ${matchingEntries.length === 1 ? 'entry' : 'entries'}`;
  emptyState.hidden = matchingEntries.length !== 0;
}

searchInput.addEventListener('input', render);
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

fetch('scammers.json')
  .then((response) => {
    if (!response.ok) throw new Error(`Could not load scammers.json (${response.status})`);
    return response.json();
  })
  .then((data) => {
    if (!Array.isArray(data) || data.some((entry) => !entry || ['discord_username', 'discord_id', 'roblox_username', 'reason', 'date_added'].some((key) => typeof entry[key] !== 'string') || (entry.proof_folder !== undefined && (typeof entry.proof_folder !== 'string' || !/^proofs\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.proof_folder))))) {
      throw new Error('scammers.json must contain the required string fields and an optional valid proof_folder path.');
    }
    entries = data;
    entriesElement.setAttribute('aria-busy', 'false');
    render();
  })
  .catch((error) => {
    console.error(error);
    entriesElement.setAttribute('aria-busy', 'false');
    entriesElement.hidden = true;
    resultCount.textContent = 'Unavailable';
    loadError.hidden = false;
  });
