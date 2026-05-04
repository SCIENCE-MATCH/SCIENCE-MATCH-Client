import { forwardRef, useState } from 'react';
import type { InputHTMLAttributes } from 'react';

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
	className?: string;
	isInvalid?: boolean;
	invalidMsg?: string;
	// setValue는 hook form 사용 시 선택 사항이 되므로 옵셔널로 변경하거나 제외 가능
	setValue?: (val: string) => void;
	placeholderKey?: string;
}

const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
	(
		{
			className = '',
			placeholder = '',
			type = 'text',
			isInvalid = false,
			invalidMsg = '',
			value,
			setValue,
			onBlur,
			onChange,
			onFocus,
			placeholderKey = 'input.placeholder',
			...props // 나머지 속성(name, onBlur 등)을 input에 전달
		},
		ref,
	) => {
		const [isFocused, setIsFocused] = useState(false);
		const hasCustomWidth = /(^|\s)w-[^\s]+/.test(className);
		const hasCustomRounded = /(^|\s)rounded(?:-[^\s]+)?/.test(className);
		const showInvalid = isInvalid && !isFocused;

		const displayPlaceholder = placeholder;
		return (
			<div className="w-full flex flex-col relative overflow-visible">
				{showInvalid && (
					<span className="absolute text-red-500 text-xs bottom-px left-5">
						{invalidMsg}
					</span>
				)}
				<input
					ref={ref} // forwardRef로 받은 ref를 여기에 연결
					className={`${hasCustomWidth ? '' : 'w-full'} ${hasCustomRounded ? '' : 'rounded-xl'} px-5
          text-[16px] font-medium outline-2 outline-border-normal 
          focus:outline-main focus:border-0
          h-14 
          placeholder:text-gray-400 ${className}
          ${value !== '' && 'outline-text-base'}
          ${showInvalid ? 'outline-red-400!' : ''}`}
					placeholder={displayPlaceholder}
					type={type}
					value={value}
					onBlur={(e) => {
						setIsFocused(false);
						onBlur?.(e);
					}}
					onChange={onChange ?? ((e) => setValue?.(e.target.value))}
					onFocus={(e) => {
						setIsFocused(true);
						onFocus?.(e);
					}}
					{...props}
					tabIndex={1}
				/>
			</div>
		);
	},
);

TextInput.displayName = 'TextInput';

export default TextInput;
