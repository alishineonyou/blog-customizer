import cn from 'clsx';
import { FormEvent, useState } from 'react';

import { Button } from 'src/ui/button';
import { ArrowButton } from 'src/ui/arrow-button';
import { Select } from 'src/ui/select';
import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

import styles from './ArticleParamsForm.module.scss';

export type ArticleParamsForm = {
	setArticleTypes: (articleTypes: ArticleStateType) => void;
};

export const ArticleParamsForm = ({ setArticleTypes }: ArticleParamsForm) => {
	const [isOpen, setIsOpen] = useState(true);

	const [fontFamilyOption, setFontFamilyOption] = useState(
		defaultArticleState.fontFamilyOption
	);
	const [fontColor, setFontColor] = useState(defaultArticleState.fontColor);
	const [backgroundColor, setBackgroundColor] = useState(
		defaultArticleState.backgroundColor
	);
	const [fontSizeOption, setFontSizeOption] = useState(
		defaultArticleState.fontSizeOption
	);

	const [contentWidth, setContentWidth] = useState(
		defaultArticleState.contentWidth
	);

	const handleSubmit = (ev: FormEvent) => {
		ev.preventDefault();
		setArticleTypes({
			fontFamilyOption,
			fontColor,
			backgroundColor,
			fontSizeOption,
			contentWidth,
		});
		setIsOpen(false);
	};

	const handleReset = () => {
		setFontFamilyOption(defaultArticleState.fontFamilyOption);
		setFontColor(defaultArticleState.fontColor);
		setBackgroundColor(defaultArticleState.backgroundColor);
		setFontSizeOption(defaultArticleState.fontSizeOption);
		setContentWidth(defaultArticleState.contentWidth);
		setArticleTypes(defaultArticleState);
	};

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
			<aside
				className={cn(styles.container, { [styles.container_open]: isOpen })}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					<div className={styles.topContainer}>
						<Select
							selected={fontFamilyOption}
							onChange={setFontFamilyOption}
							options={fontFamilyOptions}
							title='Шрифт'
						/>

						<RadioGroup
							name={fontSizeOption.title}
							options={fontSizeOptions}
							selected={fontSizeOption}
							title='Размер шрифта'
							onChange={setFontSizeOption}
						/>

						<Select
							selected={fontColor}
							onChange={setFontColor}
							options={fontColors}
							title='Цвет шрифта'
						/>

						<Separator />

						<Select
							selected={backgroundColor}
							onChange={setBackgroundColor}
							options={backgroundColors}
							title='Цвет фона'
						/>

						<Select
							selected={contentWidth}
							onChange={setContentWidth}
							options={contentWidthArr}
							title='Ширина контента'
						/>
					</div>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
