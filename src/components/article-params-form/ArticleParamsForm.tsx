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
	OptionType,
} from 'src/constants/articleProps';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

import styles from './ArticleParamsForm.module.scss';

export type ArticleParamsForm = {
	setArticleTypes: (articleTypes: ArticleStateType) => void;
};

export const ArticleParamsForm = ({ setArticleTypes }: ArticleParamsForm) => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [formArticleParams, setFormArticleParams] =
		useState(defaultArticleState);

	const handleChange = (
		key: keyof typeof defaultArticleState,
		value: OptionType
	) => {
		setFormArticleParams((prev) => ({ ...prev, [key]: value }));
	};

	const handleSubmit = (ev: FormEvent) => {
		ev.preventDefault();
		setArticleTypes(formArticleParams);
		setIsMenuOpen(false);
	};

	const handleReset = () => {
		setFormArticleParams(defaultArticleState);
		setArticleTypes(defaultArticleState);
	};

	return (
		<>
			<ArrowButton
				isOpen={isMenuOpen}
				onClick={() => setIsMenuOpen(!isMenuOpen)}
			/>
			<aside
				className={cn(styles.container, {
					[styles.container_open]: isMenuOpen,
				})}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					<div className={styles.topContainer}>
						<Select
							selected={formArticleParams.fontFamilyOption}
							onChange={(val) => handleChange('fontFamilyOption', val)}
							options={fontFamilyOptions}
							title='Шрифт'
						/>

						<RadioGroup
							name={formArticleParams.fontSizeOption.title}
							selected={formArticleParams.fontSizeOption}
							onChange={(val) => handleChange('fontSizeOption', val)}
							options={fontSizeOptions}
							title='Размер шрифта'
						/>

						<Select
							selected={formArticleParams.fontColor}
							onChange={(val) => handleChange('fontColor', val)}
							options={fontColors}
							title='Цвет шрифта'
						/>

						<Separator />

						<Select
							selected={formArticleParams.backgroundColor}
							onChange={(val) => handleChange('backgroundColor', val)}
							options={backgroundColors}
							title='Цвет фона'
						/>

						<Select
							selected={formArticleParams.contentWidth}
							onChange={(val) => handleChange('contentWidth', val)}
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
