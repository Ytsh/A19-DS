import './button.css';

/**
 * @typedef { import("react").ButtonHTMLAttributes<HTMLButtonElement> & {
 *   variant?: 'primary' | 'secondary' | 'destructive',
 *   size?: 'sm' | 'md' | 'lg'
 * } } ButtonProps
 */

/**
 * @param {ButtonProps} props
 */
export default function Button({
        children, variant='primary', size='md',
        disabled=false, className='', ...props
    }){
       
        const base = 'btn';

        const variantClass = {
            primary:'btn-primary',
            secondary: 'btn-secondary',
            destructive: 'btn-destructive',
            light:'btn-light'
        } [variant] ?? 'btn-primary'

        const sizeClass = {
            sm:'btn-sm',
            md:'btn-md',
            lg:'btn-lg'
        }[size] ?? 'btn-md'
        // s = "hello" + btn + "k cha"
        // s = ` hello ${btn} k cha `
        // s = " hello 'k cha' "
        // s = 'hello "k cha" '
        // s = `hello "k cha" `

        return(
            <button className={ `${base} ${variantClass} ${sizeClass} 
                ${disabled? 'btn-disabled':''} ${className}` } 
                disabled = {disabled} {...props}>
                    {children}
            </button>
        )


    }