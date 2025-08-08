
import Link from 'next/link'
import style from './navbar1.css'
export default function navbar() {
  return (
       <div className="contain">
      <div>
        <Link href="/Assignment1">Assignment1</Link>
      </div>
      <div>
        <Link href="/Assignment2">Assignment2</Link>
      </div>
      <div>
        <Link href="/Assignment3">Assignment3</Link>
      </div>
      <div>
        <Link href="/Assignment4">Assignment4</Link>
      </div>
    </div>
  )
}
