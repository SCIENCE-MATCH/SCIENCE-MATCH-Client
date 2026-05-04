import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import Button from '@/components/common/Button';
import TextInput from '@/components/common/TextInput';
import Logo from '@/components/domain/Logo';

interface SignUpFormValues {
	name: string;
	email: string;
	password: string;
	phoneNum: string;
	pwCheck: string;
}

function SignUp() {
	const navigate = useNavigate();
	const namePattern = /^[A-Za-z가-힣]{2,10}$/;
	const emailPattern =
		/^[a-zA-Z0-9._-]{2,64}@[a-zA-Z0-9.-]{2,255}\.[a-zA-Z]{2,4}$/;
	const pwPattern = /^(?=.*[a-zA-Z])(?=.*\d)[A-Za-z\d]{8,16}$/;
	const phoneNumPattern = /^[0-9]{10,11}$/;

	const {
		watch,
		setValue,
		handleSubmit,
		register,
		formState: { errors },
	} = useForm<SignUpFormValues>({
		mode: 'onBlur',
		reValidateMode: 'onBlur',
		defaultValues: {
			name: '',
			email: '',
			password: '',
			phoneNum: '',
			pwCheck: '',
		},
	});

	const nameField = register('name', {
		validate: (value) =>
			value === '' || namePattern.test(value) || '한글, 영문 2~10자리',
	});
	const emailField = register('email', {
		validate: (value) =>
			value === '' || emailPattern.test(value) || '이메일 형식이 아닙니다.',
	});
	const phoneField = register('phoneNum', {
		validate: (value) =>
			value === '' ||
			phoneNumPattern.test(value) ||
			'올바르지 않은 전화번호입니다',
	});
	const passwordField = register('password', {
		validate: (value) =>
			value === '' || pwPattern.test(value) || '영문, 숫자 조합 8~16자리',
	});
	const pwCheckField = register('pwCheck', {
		validate: (value) =>
			value === '' ||
			password === '' ||
			value === password ||
			'비밀번호 불일치',
	});

	const name = watch('name');
	const email = watch('email');
	const password = watch('password');
	const phoneNum = watch('phoneNum');
	const pwCheck = watch('pwCheck');

	const fillName = (nextName: string) => {
		if (nextName.length < 11) {
			setValue('name', nextName, {
				shouldDirty: true,
				shouldValidate: false,
			});
		}
	};

	const fillPhoneNum = (nextPhoneNum: string) => {
		const newValue = nextPhoneNum.replace(/[^0-9]/g, '');
		if (/^\d*$/.test(newValue) && newValue.length < 12) {
			if (phoneNum === '') {
				setValue('phoneNum', '010' + newValue, {
					shouldDirty: true,
					shouldValidate: false,
				});
			} else if (newValue.length < 4) {
				setValue('phoneNum', '', {
					shouldDirty: true,
					shouldValidate: false,
				});
			} else {
				setValue('phoneNum', newValue, {
					shouldDirty: true,
					shouldValidate: false,
				});
			}
		}
	};

	const fillPassword = (nextPassword: string) => {
		if (nextPassword.length < 17) {
			setValue('password', nextPassword, {
				shouldDirty: true,
				shouldValidate: false,
			});
		}
	};

	const fillPwCheck = (nextPwCheck: string) => {
		if (nextPwCheck.length < 17) {
			setValue('pwCheck', nextPwCheck, {
				shouldDirty: true,
				shouldValidate: false,
			});
		}
	};

	const formatPhoneNum = (num: string) => {
		if (num.length <= 3) return num;
		if (num.length <= 7) return `${num.slice(0, 3)}-${num.slice(3)}`;
		return `${num.slice(0, 3)}-${num.slice(3, 7)}-${num.slice(7)}`;
	};

	const validName = namePattern.test(name);
	const validEmail = emailPattern.test(email);
	const validPw = pwPattern.test(password);
	const validPhoneNum = phoneNumPattern.test(phoneNum);
	const pwAccord = password === pwCheck && password !== '';
	const submitAble =
		validEmail &&
		pwAccord &&
		validName &&
		validName &&
		validPhoneNum &&
		validPw;

	const onSubmit = handleSubmit(() => {});

	return (
		<form
			className="flex flex-col items-center justify-center max-[900px]:w-full"
			onSubmit={onSubmit}
		>
			<div className="flex flex-col w-90 gap-4">
				<div
					className="flex flex-row items-center justify-center h-24 w-full cursor-pointer max-[900px]:w-full max-[900px]:h-32"
					onClick={() => {
						navigate('/');
					}}
				>
					<Logo />
				</div>

				<TextInput
					required={true}
					type="text"
					placeholder="이름"
					name={nameField.name}
					ref={nameField.ref}
					onBlur={nameField.onBlur}
					value={name}
					onChange={(e) => fillName(e.target.value)}
					isInvalid={Boolean(errors.name)}
					invalidMsg={(errors.name?.message as string) ?? '한글, 영문 2~10자리'}
					className="w-full px-5 title-s-semibold rounded-full max-[900px]:w-full max-[900px]:h-16 max-[900px]:rounded-2xl"
				/>
				<TextInput
					placeholder="이메일@example.com"
					name={emailField.name}
					ref={emailField.ref}
					onBlur={emailField.onBlur}
					value={email}
					onChange={(e) =>
						setValue('email', e.target.value, {
							shouldDirty: true,
							shouldValidate: false,
						})
					}
					isInvalid={Boolean(errors.email)}
					invalidMsg={
						(errors.email?.message as string) ?? '이메일 형식이 아닙니다.'
					}
					spellCheck="false"
					className="w-full px-5 title-s-semibold rounded-full max-[900px]:w-full max-[900px]:h-16 max-[900px]:rounded-2xl"
				/>
				<TextInput
					placeholder="전화번호"
					name={phoneField.name}
					ref={phoneField.ref}
					onBlur={phoneField.onBlur}
					value={formatPhoneNum(phoneNum)}
					onChange={(e) => fillPhoneNum(e.target.value)}
					isInvalid={Boolean(errors.phoneNum)}
					invalidMsg={
						(errors.phoneNum?.message as string) ??
						'올바르지 않은 전화번호입니다'
					}
					className="w-full px-5 title-s-semibold rounded-full max-[900px]:w-full max-[900px]:h-16 max-[900px]:rounded-2xl"
				/>
				<TextInput
					type="password"
					placeholder="비밀번호"
					name={passwordField.name}
					ref={passwordField.ref}
					onBlur={passwordField.onBlur}
					value={password}
					onChange={(e) => fillPassword(e.target.value)}
					isInvalid={Boolean(errors.password)}
					invalidMsg={
						(errors.password?.message as string) ?? '영문, 숫자 조합 8~16자리'
					}
					className="w-full px-5 title-s-semibold rounded-full max-[900px]:w-full max-[900px]:h-16 max-[900px]:rounded-2xl"
				/>
				<TextInput
					type="password"
					placeholder="비밀번호 확인"
					name={pwCheckField.name}
					ref={pwCheckField.ref}
					onBlur={pwCheckField.onBlur}
					value={pwCheck}
					onChange={(e) => fillPwCheck(e.target.value)}
					isInvalid={Boolean(errors.pwCheck)}
					invalidMsg={(errors.pwCheck?.message as string) ?? '비밀번호 불일치'}
					className="w-full px-5 title-s-semibold rounded-full max-[900px]:w-full max-[900px]:h-16 max-[900px]:rounded-2xl"
				/>

				<div className="mt-2 w-full flex items-center justify-center">
					<Button
						kind="filled"
						color="main"
						size="small"
						type="submit"
						disabled={!submitAble}
						className="w-40 rounded-[10rem] title-s-semibold text-white max-[900px]:w-[80%] max-[900px]:h-16 max-[900px]:rounded-2xl max-[900px]:-mt-2 max-[900px]:mb-14"
					>
						회원 가입
					</Button>
				</div>
			</div>
		</form>
	);
}

export default SignUp;
