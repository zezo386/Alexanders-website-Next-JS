import Link from 'next/link';

export default function NotFound(){
    return (
        <div className="flex flex-col gap-12 items-center justify-center bg-[#4194e6] py-50">
            <h1 className="text-4xl">Page Not Found</h1>
            <p className='text-l'>the page you are trying to access is not currently avalible</p>
            <Link href="/" className='text-blue-500'>Go back to Home</Link>
        </div>
    )
}