function handleFileList(data) {
	const container = document.createElement('div')
	container.append(
		document.createElement('br'),
		'or Select: '
		)
	container.classList.add('select-direct')
	const selectMenu = document.createElement('select')
	let list = data.trim().split('\n')
	list.unshift('')
	// Use DocumentFragment to batch DOM operations and reduce reflows
	const fragment = document.createDocumentFragment()
	list.forEach(e => {
		const temp = document.createElement('option')
		temp.value = e
		temp.append(e.split('/').pop())
		fragment.append(temp)
	})
	selectMenu.append(fragment)
	selectMenu.addEventListener('change', handleSelected)
	container.append(selectMenu)
	document.getElementById('entry').after(container)
}
function handleSelected(e) {
	if (e.target.value === '') {
		return
	}
	fetch(e.target.value).then(e => {
		if (!e.ok) {
			throw new Error('Fetch Fail')
		}
		return e.text()
	}).then(data => {
		document.getElementById('content').innerHTML = marked.parse(data)
		// Use the shared helper function defined in index.js
		// Note: This file must be loaded after index.js (see index.html script loading order)
		attachCollapseListeners()
	}).catch(err => {
		console.error(err)
	})
}
fetch('./config.txt').then(e => {
	if (!e.ok) {
		throw new Error('Fetch Fail')
	}
	return e.text()
}).then(handleFileList).catch(err => {
	console.error(err)
})