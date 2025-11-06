# Form Validation Guide for Android Developers

## 🎯 React Native Forms vs Android/Jetpack Compose

### Android/Compose Form Validation:
```kotlin
// ViewModel with validation
class LoginViewModel : ViewModel() {
    var email by mutableStateOf("")
    var password by mutableStateOf("")
    var emailError by mutableStateOf<String?>(null)
    var passwordError by mutableStateOf<String?>(null)
    
    fun validateAndLogin() {
        emailError = when {
            email.isEmpty() -> "Email is required"
            !email.contains("@") -> "Invalid email"
            else -> null
        }
        
        passwordError = when {
            password.isEmpty() -> "Password is required"
            password.length < 6 -> "Password too short"
            else -> null
        }
        
        if (emailError == null && passwordError == null) {
            login()
        }
    }
}
```

### React Native with react-hook-form + Zod:
```typescript
// Validation schema (like data class with validation)
const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password too short'),
});

// In component
const { control, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(loginSchema),
});
```

---

## 📦 Libraries Installed

```json
{
  "react-hook-form": "^7.x",     // Form state management
  "zod": "^3.x",                 // Schema validation
  "@hookform/resolvers": "^3.x"  // Zod + react-hook-form integration
}
```

| Library | Purpose | Android Equivalent |
|---------|---------|-------------------|
| `react-hook-form` | Form state & validation | EditText + TextWatcher |
| `zod` | Schema validation | Data class validation |
| `@hookform/resolvers` | Integration layer | ViewModel validation logic |

---

## 🔧 Setup: Validation Schemas

### **lib/validation.ts** - Validation Rules

```typescript
import { z } from 'zod';

// ============================================
// LOGIN SCHEMA
// ============================================
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')           // Not empty
    .email('Invalid email address'),       // Valid email format
  
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

// TypeScript type inference from schema
export type LoginFormData = z.infer<typeof loginSchema>;
```

**Android equivalent:**
```kotlin
data class LoginData(
    val email: String,
    val password: String
) {
    fun validate(): ValidationResult {
        if (email.isEmpty()) return ValidationResult.Error("Email required")
        if (!email.contains("@")) return ValidationResult.Error("Invalid email")
        if (password.length < 6) return ValidationResult.Error("Password too short")
        return ValidationResult.Success
    }
}
```

---

### Complex Validation: Register Form

```typescript
export const registerSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters'),
  
  email: z
    .string()
    .email('Invalid email address'),
  
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .regex(/[A-Z]/, 'Must contain uppercase letter')
    .regex(/[a-z]/, 'Must contain lowercase letter')
    .regex(/[0-9]/, 'Must contain number'),
  
  confirmPassword: z
    .string()
    .min(1, 'Please confirm your password'),
  
  acceptTerms: z
    .boolean()
    .refine(val => val === true, {
      message: 'You must accept the terms',
    }),
})
// Cross-field validation (like password matching)
.refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'], // Set error on this field
});
```

**Validation features:**

| Validation | Zod Method | Example |
|------------|------------|---------|
| Required | `.min(1, message)` | `z.string().min(1, 'Required')` |
| Email | `.email(message)` | `z.string().email('Invalid')` |
| Min length | `.min(n, message)` | `z.string().min(6, 'Too short')` |
| Max length | `.max(n, message)` | `z.string().max(50, 'Too long')` |
| Regex | `.regex(pattern, msg)` | `z.string().regex(/[A-Z]/, 'Need uppercase')` |
| Custom | `.refine(fn, msg)` | `z.boolean().refine(v => v === true, 'Accept')` |
| Cross-field | `schema.refine(fn, msg)` | Password matching |

---

## 📱 Login Screen - Complete Example

### **app/login.tsx**

```typescript
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginFormData } from '@/lib/validation';

export default function LoginScreen() {
  // 1. INITIALIZE FORM
  const {
    control,        // Control form fields
    handleSubmit,   // Submit handler
    formState: { errors }, // Validation errors
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema), // Use Zod for validation
    defaultValues: {
      email: '',
      password: '',
    },
  });

  // 2. SUBMIT HANDLER
  const onSubmit = async (data: LoginFormData) => {
    // data is fully validated and typed!
    console.log(data.email, data.password);
    
    // Call API
    await api.post('/auth/login', data);
  };

  return (
    <View>
      {/* 3. CONTROLLED INPUT */}
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            placeholder="Email"
            onBlur={onBlur}              // Mark field as touched
            onChangeText={onChange}      // Update form state
            value={value}                // Current value
            keyboardType="email-address"
            autoCapitalize="none"
          />
        )}
      />
      
      {/* 4. SHOW ERROR */}
      {errors.email && (
        <Text className="text-red-500">
          {errors.email.message}
        </Text>
      )}

      {/* 5. SUBMIT BUTTON */}
      <TouchableOpacity onPress={handleSubmit(onSubmit)}>
        <Text>Login</Text>
      </TouchableOpacity>
    </View>
  );
}
```

---

## 🔍 Understanding react-hook-form

### 1. **useForm Hook**

```typescript
const {
  control,        // Pass to Controller components
  handleSubmit,   // Wraps your submit function
  formState,      // Form state (errors, isDirty, isValid, etc.)
  watch,          // Watch field values
  reset,          // Reset form
  setValue,       // Set field value programmatically
} = useForm<FormData>({
  resolver: zodResolver(schema),
  defaultValues: { ... },
  mode: 'onChange',  // When to validate: onChange, onBlur, onSubmit
});
```

**Android equivalent:**
```kotlin
// Like combining EditText state + validation logic
class FormViewModel : ViewModel() {
    val email = MutableStateFlow("")
    val password = MutableStateFlow("")
    val errors = MutableStateFlow<Map<String, String>>(emptyMap())
    
    fun handleSubmit() {
        if (validate()) {
            submit()
        }
    }
}
```

---

### 2. **Controller Component**

Bridges react-hook-form with React Native components:

```typescript
<Controller
  control={control}                    // From useForm
  name="email"                         // Field name (must match schema)
  render={({ field }) => (             // Render prop
    <TextInput
      onBlur={field.onBlur}           // Mark as touched
      onChangeText={field.onChange}    // Update value
      value={field.value}              // Current value
    />
  )}
/>
```

**What each prop does:**

| Prop | Purpose | Android Equivalent |
|------|---------|-------------------|
| `control` | Form controller | ViewModel reference |
| `name` | Field identifier | Variable name |
| `field.onChange` | Update value | `text.value = newValue` |
| `field.onBlur` | Mark touched | `onFocusChanged` |
| `field.value` | Current value | `text.value` |

---

### 3. **Form State**

```typescript
const { formState } = useForm();

// Available states:
formState.errors        // Validation errors per field
formState.isDirty       // Has form been modified?
formState.isValid       // Is form valid?
formState.isSubmitting  // Is submission in progress?
formState.touchedFields // Which fields have been touched?
```

**Android equivalent:**
```kotlin
class FormState {
    var errors: Map<String, String> = emptyMap()
    var isDirty: Boolean = false
    var isValid: Boolean = false
    var isSubmitting: Boolean = false
    var touchedFields: Set<String> = emptySet()
}
```

---

## 🎨 Styling Form Fields with Errors

### Dynamic Styling Based on Validation:

```typescript
<TextInput
  className={`
    bg-gray-50 rounded-xl px-4 py-4 text-base
    ${errors.email 
      ? 'border-2 border-red-500'      // Error state
      : 'border border-gray-200'        // Normal state
    }
  `}
  placeholder="Email"
  // ...
/>

{errors.email && (
  <Text className="text-red-500 text-sm mt-1">
    {errors.email.message}
  </Text>
)}
```

**Jetpack Compose equivalent:**
```kotlin
OutlinedTextField(
    value = email,
    onValueChange = { email = it },
    isError = emailError != null,
    label = { Text("Email") },
    colors = TextFieldDefaults.colors(
        errorBorderColor = Color.Red,
        errorLabelColor = Color.Red
    )
)
if (emailError != null) {
    Text(emailError!!, color = Color.Red)
}
```

---

## 🔐 Advanced Patterns

### 1. **Conditional Validation**

```typescript
const profileSchema = z.object({
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone')
    .optional()           // Field is optional
    .or(z.literal('')),   // Allow empty string
});
```

---

### 2. **Cross-Field Validation** (Password Matching)

```typescript
const schema = z.object({
  password: z.string().min(6),
  confirmPassword: z.string(),
})
.refine(
  data => data.password === data.confirmPassword,
  {
    message: 'Passwords do not match',
    path: ['confirmPassword'],  // Put error on this field
  }
);
```

**Android equivalent:**
```kotlin
fun validatePasswordMatch(password: String, confirm: String): String? {
    return if (password != confirm) {
        "Passwords do not match"
    } else null
}
```

---

### 3. **Custom Checkbox/Toggle**

```typescript
<Controller
  control={control}
  name="acceptTerms"
  render={({ field: { onChange, value } }) => (
    <TouchableOpacity
      onPress={() => onChange(!value)}  // Toggle boolean
      className="flex-row items-center"
    >
      <View className={`w-6 h-6 rounded ${
        value ? 'bg-blue-500' : 'border-2 border-gray-300'
      }`}>
        {value && <Text className="text-white">✓</Text>}
      </View>
      <Text>I accept the terms</Text>
    </TouchableOpacity>
  )}
/>
```

---

### 4. **Watch Field Values** (Real-time)

```typescript
const { watch } = useForm();

// Watch single field
const password = watch('password');

// Watch multiple fields
const [email, password] = watch(['email', 'password']);

// Watch all fields
const formData = watch();

// React to changes
useEffect(() => {
  console.log('Password changed:', password);
}, [password]);
```

**Android equivalent:**
```kotlin
val password by viewModel.password.collectAsState()

LaunchedEffect(password) {
    println("Password changed: $password")
}
```

---

### 5. **Set Value Programmatically**

```typescript
const { setValue } = useForm();

// Set single field
setValue('email', 'user@example.com');

// Set with validation
setValue('email', 'user@example.com', { 
  shouldValidate: true 
});

// Set with dirty flag
setValue('email', 'user@example.com', { 
  shouldDirty: true 
});
```

---

### 6. **Reset Form**

```typescript
const { reset } = useForm();

// Reset to default values
reset();

// Reset to new values
reset({
  email: '',
  password: '',
});

// Reset specific fields
reset({ email: '' }, { 
  keepValues: true  // Keep other fields 
});
```

---

## 🚀 Complete Working Example

### Navigation from Tab to Login:

Update `app/(tabs)/two.tsx`:

```typescript
import { router } from 'expo-router';

<TouchableOpacity 
  onPress={() => router.push('/login')}
  className="bg-blue-500 rounded-lg py-3 items-center"
>
  <Text className="text-white font-semibold">Go to Login</Text>
</TouchableOpacity>
```

---

## 📋 Form Validation Checklist

✅ **Schema Definition** (`lib/validation.ts`)
- Define validation rules with Zod
- Export TypeScript types

✅ **Form Setup** (Screen component)
- Initialize with `useForm()`
- Add zodResolver
- Set default values

✅ **Form Fields**
- Wrap inputs with `<Controller>`
- Connect onChange, onBlur, value
- Style based on errors

✅ **Error Display**
- Check `errors.fieldName`
- Show error message
- Style input differently

✅ **Submit Handler**
- Use `handleSubmit(onSubmit)`
- Handle loading state
- Handle API errors

✅ **User Experience**
- Show loading spinner
- Disable button while submitting
- Clear errors after submit
- Navigate on success

---

## 🎯 Quick Reference

### Common Validation Patterns:

```typescript
// Email
z.string().email('Invalid email')

// Required
z.string().min(1, 'Required')

// Length range
z.string().min(2).max(50)

// Regex pattern
z.string().regex(/[A-Z]/, 'Need uppercase')

// Optional field
z.string().optional()

// Boolean required true
z.boolean().refine(v => v === true, 'Must accept')

// Number
z.number().min(18, 'Must be 18+').max(100)

// Enum
z.enum(['male', 'female', 'other'])

// Date
z.date().min(new Date('2000-01-01'))

// Array
z.array(z.string()).min(1, 'Select at least one')

// Nested object
z.object({
  address: z.object({
    street: z.string(),
    city: z.string(),
  })
})
```

---

## 🔗 Test Your Forms

1. **Start the app:**
   ```bash
   npm start
   ```

2. **Navigate to login:**
   - Open the app
   - Go to Settings tab
   - Find "Go to Login" button

3. **Try these tests:**
   - ❌ Submit empty form → See required errors
   - ❌ Enter invalid email → See email error
   - ❌ Short password → See length error
   - ✅ Valid data → See loading → Success

4. **Try register:**
   - Click "Sign Up" from login
   - Test password requirements
   - Test password matching
   - Test checkbox validation

---

## 📱 Screenshots (What You'll See)

### Login Screen:
- Email input with validation
- Password input with validation
- Forgot password link
- Social login buttons
- Register link

### Register Screen:
- Name, email, password fields
- Password requirements displayed
- Confirm password matching
- Terms checkbox
- Validation messages

---

## 🆚 Android vs React Native Forms Summary

| Feature | Android/Compose | React Native |
|---------|----------------|--------------|
| Form state | ViewModel + StateFlow | useForm hook |
| Validation | Manual if/else | Zod schema |
| Error display | Composable state | errors.field.message |
| Field binding | remember + mutableStateOf | Controller |
| Submit | onClick + validation | handleSubmit(onSubmit) |
| Loading state | MutableStateFlow | useState |

---

**🎉 You now have complete form validation with login/register! Ready to use in production!**

