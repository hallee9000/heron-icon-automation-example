import { forwardRef, type ComponentPropsWithoutRef } from "react"

type IconProps = Omit<ComponentPropsWithoutRef<"svg">, "size" | "dangerouslySetInnerHTML"> & { size?: number | string }

const IconFries = forwardRef<SVGSVGElement, IconProps>(function IconFries({ size, width, height, children, ...svgProps }, ref) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" {...svgProps} width={width ?? size ?? "24"} height={height ?? size ?? "24"} ref={ref}>
      <path opacity="0.3" d="M13.0001 2C11.8956 2 11.0001 2.89543 11.0001 4V5H10.0002C10.0002 3.89543 9.10476 3 8.00019 3H7.00019C5.89562 3 5.00019 3.89543 5.00019 5V9.00269C3.86779 9.06098 3.00087 10.0567 3.1151 11.199L3.82505 18.2985C3.97841 19.8321 5.2689 21 6.81016 21H17.1902C18.7314 21 20.0219 19.8321 20.1753 18.2985L20.8852 11.199C20.9995 10.0567 20.1325 9.06098 19.0001 9.00269V6C19.0001 4.89543 18.1047 4 17.0001 4H16.0001C16.0001 2.89543 15.1047 2 14.0001 2H13.0001Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
      <path d="M6 10V5C6 4.44772 6.44772 4 7 4H8C8.55228 4 9 4.44772 9 5V11.5M12 11V4C12 3.44772 12.4477 3 13 3H14C14.5523 3 15 3.44772 15 4V10M15 12V6C15 5.44772 15.4477 5 16 5H17C17.5523 5 18 5.44772 18 6V10M9 11V7C9 6.44772 9.44772 6 10 6H11C11.5523 6 12 6.44772 12 7V12.5M12.0001 13C13.8172 13 15.408 12.0306 16.2834 10.5808C16.4889 10.2405 16.8409 10 17.2384 10H18.8951C19.4867 10 19.949 10.5108 19.8901 11.0995L19.1802 18.199C19.078 19.2214 18.2176 20 17.1901 20H6.81006C5.78256 20 4.92223 19.2214 4.81999 18.199L4.11004 11.0995C4.05117 10.5108 4.51346 10 5.10508 10H6.76175C7.15923 10 7.51128 10.2405 7.71673 10.5808C8.59216 12.0306 10.1829 13 12.0001 13Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
      {children}
    </svg>
  )
})

IconFries.displayName = "IconFries"

export default IconFries
