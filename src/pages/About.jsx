import MainLayout from '../layouts/MainLayout'

function About() {
  return (
    <MainLayout>
        <section>
            <h3 className="text-xl font-bold text-amber-900">
            About US
          </h3>
        </section>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="rounded-lg bg-white p-6 shadow-sm">
         <img src="images/about.jpeg" alt="Welcome to Imoroy Cafe" />
        </section>

        <section className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-teal-700">
            ข้อมูลการติดต่อ
          </h3>

          <p className="mt-3 text-gray-600">
            <p className="font-semibold">ที่อยู่ร้าน</p> 368/18 9 ต. บ่อพลับ อ.เมือง จ.นครปฐม 73000
            <br />
            <p className="font-semibold">โทรศัพท์</p> 0807757398
            <br />
            <p className="font-semibold">อีเมล</p> Athippkaorn@Gmail.com
            <br />
            
          </p>
          <h3 className="text-xl font-bold text-teal-700">
            เวลาทำการ
          </h3>

          <p className="mt-3 text-gray-600">
            <p className="font-semibold">วันจันทร์ - วันศุกร์</p> :10:00 - 21:00 น.
         
          </p>
        </section>

      </div>

    </MainLayout>
  )
}

export default About