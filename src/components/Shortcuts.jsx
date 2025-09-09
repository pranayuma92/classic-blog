import React, { useState } from 'react';
import FileIcon from '../assets/icons/file-txt-graphite.svg';
import FolederIcon from '../assets/icons/folder-graphite.svg';

const Shortcuts = ({
	onAboutClick,
	onBlogClick
}) => {
	const [activeShortcut, setActiveShortcut] = useState(null);

	const handleClick = (e, shortcutName, onDoubleClick) => {
		switch (e.detail) {
			case 1:
				setActiveShortcut(shortcutName);
				break;
			case 2:
				onDoubleClick?.();
				setActiveShortcut(null)
				break;
			default:
				break;
		}
	};

	return (
		<div className="desktop_shortcuts">
			<div
				className={`shortcut ${activeShortcut === "about" ? "active" : ""}`}
				onClick={(e) => handleClick(e, "about", onAboutClick)}
			>
				<img src={FileIcon} />
				<span>About</span>
			</div>
			<div
				className={`shortcut ${activeShortcut === "blogs" ? "active" : ""}`}
				onClick={(e) => handleClick(e, "blogs", onBlogClick)}
			>
				<img src={FolederIcon} />
				<span>Blogs</span>
			</div>
			<div
				className={`shortcut ${activeShortcut === "works" ? "active" : ""}`}
				onClick={(e) => handleClick(e, "works", onBlogClick)}
			>
				<img src={FolederIcon} />
				<span>Works</span>
			</div>
		</div>
	);
};
export default Shortcuts;