"use client"

import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

function OfficialProductLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-shop-position="purchase"
      className="flex flex-col items-center justify-center gap-1 rounded-xl bg-[#00634c] px-4 py-4 text-center text-white shadow-sm transition-colors hover:bg-[#004d3b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00634c]"
    >
      <span className="text-lg font-bold">公式オンラインショップ <span aria-hidden="true">↗</span></span>
      <span className="text-sm">{label}</span>
    </a>
  )
}

export default function ChashuLandingPage() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  const reviews = [
    {
      comment:
        "必要な分だけ解凍できるのでとても便利。ラーメンはもちろん、チャーハンや丼物にも使えて重宝しています。味も本格的で家族にも好評でした。",
      rating: 5,
      source: "楽天",
      product: "冷凍カット済み700g",
    },
    {
      comment:
        "カット済みで使いやすく、2枚ずつの個包装がありがたいです。温めずそのままでも美味しく食べられました。リピート決定です。",
      rating: 5,
      source: "楽天",
      product: "冷凍カット済み700g",
    },
    {
      comment:
        "思ったより薄切りでしたが、ラーメンのトッピングにはちょうど良い厚さ。お酒のおつまみにも使いやすく、便利な商品だと思います。",
      rating: 4,
      source: "楽天",
      product: "冷凍カット済み700g",
    },
    {
      comment:
        "見た目は不揃いでも味は抜群。200gずつの小分けなので使いやすく、冷凍庫に常備しています。コスパが良くて助かります。",
      rating: 5,
      source: "楽天",
      product: "冷凍訳あり800g",
    },
    {
      comment: "子どもが大好きであっという間になくなります。量がしっかりあるので家族みんなで楽しめるのが嬉しいです。",
      rating: 5,
      source: "楽天",
      product: "冷凍訳あり800g",
    },
    {
      comment: "タレの味が絶妙でご飯が進みます。お弁当のおかずや夜食にもピッタリで、買って正解でした。",
      rating: 5,
      source: "楽天",
      product: "冷凍訳あり800g",
    },
    {
      comment:
        "二郎系ラーメンにピッタリ！厚切りで食べ応えがあり、常温保存できるのも便利。個包装で扱いやすいのも良いです。",
      rating: 5,
      source: "楽天",
      product: "レトルト極厚カット650g",
    },
    {
      comment:
        "少し味が薄めに感じましたが、ラーメンにのせるとバランスが良くなります。家で豪快に楽しめるチャーシューです。",
      rating: 4,
      source: "楽天",
      product: "レトルト極厚カット650g",
    },
    {
      comment:
        "インスタントラーメンが一気に豪華になります。枚数も多くて使いやすく、非常食としても常備しておきたいです。",
      rating: 5,
      source: "楽天",
      product: "レトルト中厚スライス400g",
    },
    {
      comment: "常温保存できるので保存食に便利。味もしっかりしていて、ご飯のおかずやおつまみにも最適でした。",
      rating: 5,
      source: "楽天",
      product: "レトルト中厚スライス400g",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-center">
            <Image
              src="/images/e3-83-98-e3-83-83-e3-82-bf-e3-83-bc-e7-94-a8-e3-83-96-e3-83-a9-e3-83-b3-e3-83-89-e9-a4-a8-e3-83-ad-e3-82-b4.jpeg"
              alt="AIZU BRAND HALL"
              width={120}
              height={48}
              className="object-contain"
              priority
            />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[40vh] md:h-[50vh] lg:h-[60vh] w-full">
        <div className="relative w-full h-full overflow-hidden">
          <Image
            src="/images/e3-83-a1-e3-82-a4-e3-83-b3-e3-83-93-e3-82-b8-e3-83-a5-e3-82-a2-e3-83-ab-e3-82-a2-e3-83-bc-e3-83-88-e3-83-9c-e3-83-bc-e3-83-89-201.jpg"
            alt="ラーメン屋が作る本物のチャーシュー"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
      </section>

      {/* Main Copy Section */}
      <section className="py-6 md:py-12 lg:py-16 bg-gray-50">
        <div className="container mx-auto px-3 md:px-6 text-center max-w-6xl">
          <Badge className="mb-3 md:mb-4 text-xs md:text-sm lg:text-base bg-amber-600 text-white hover:bg-amber-700 px-3 py-1">
            ラーメン屋が作る本物のチャーシュー
          </Badge>
          <h1
            className="text-xl md:text-3xl lg:text-5xl font-bold mb-4 md:mb-6 text-gray-900 leading-tight px-2"
            style={{ wordBreak: "keep-all", lineBreak: "strict" }}
          >
            累計10万セット販売突破！
            <br className="md:hidden" />
            ご家庭で"ラーメン店の味"を
            <br className="md:hidden" />
            再現。
          </h1>
          <div
            className="max-w-4xl mx-auto text-sm md:text-base lg:text-lg text-gray-700 leading-relaxed space-y-3 md:space-y-4 px-2"
            style={{ wordBreak: "keep-all", lineBreak: "strict", overflowWrap: "break-word" }}
          >
            <p>
              ラーメンを自宅で作るとき、一番手に入りにくい具材は「チャーシュー」です。スーパーでも見かけますが、多くは加工肉のような食感で、本格的な味わいとは異なります。
            </p>
            <p>
              本物のチャーシューは製造に手間がかかり、機械化も難しいため、大手メーカーの参入が少なく、ラーメン店の味をそのまま家庭で楽しめる商品はほとんどありません。
            </p>
            <p>
              そこで当店では、長年チャーシューを作り続けてきた職人が、ラーメン屋と同じ製法で仕込んだ「ラーメン屋が作る本物のチャーシュー」を開発。
            </p>
            <p>これまでに累計10万セットを販売し、多くのお客様にご好評いただいています。</p>
            <p className="font-bold text-lg md:text-xl text-amber-600">
              ぜひこの機会に、ラーメン店さながらの本格チャーシューをご家庭でご堪能ください。送料は無料です。
            </p>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-6 md:py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-3 md:px-6 max-w-6xl">
          <h2
            className="text-xl md:text-2xl lg:text-3xl font-bold text-center mb-4 md:mb-6 lg:mb-8 text-gray-900 px-2"
            style={{ wordBreak: "keep-all", lineBreak: "strict" }}
          >
            いつもありがとうございます。
            <br className="md:hidden" />
            沢山のお客様にご好評頂いています。
          </h2>

          {/* Top Row - Awards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 mb-4 md:mb-6 lg:mb-8 max-w-2xl mx-auto px-2">
            <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
              <Image
                src="/images/e6-a5-bd-e5-a4-a9-e6-9c-80-e5-84-aa-e7-a7-80-e3-82-b7-e3-83-a7-e3-83-83-e3-83-97.png"
                alt="楽天最優秀ショップ"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
              <Image
                src="/images/e3-83-a1-e3-83-ab-e3-82-ab-e3-83-aa-e3-82-a2-e3-83-af-e3-83-bc-e3-83-89-e5-8f-97-e8-b3-9e.png"
                alt="メルカリアワード"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Bottom Row - Rankings */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 max-w-4xl mx-auto px-2 mb-6 md:mb-8">
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="/images/e6-a5-bd-e5-a4-a9-e8-a8-b3-e3-81-82-e3-82-8a1-e4-bd-8d.jpeg"
                alt="訳あり1位"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="/images/e6-a5-bd-e5-a4-a9-e3-83-81-e3-83-a3-e3-83-bc-e3-82-b7-e3-83-a5-e3-83-bc-e3-82-b9-e3-83-a9-e3-82-a4-e3-82-b9-ef-bc-91-e4-bd-8d.jpeg"
                alt="カット済み1位"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="/images/e6-a5-bd-e5-a4-a9-e3-83-ac-e3-83-88-e3-83-ab-e3-83-88-e3-83-90-e3-83-a9-e3-83-81-e3-83-a3-e3-83-bc-e3-82-b7-e3-83-a5-e3-83-bc-ef-bc-91-e4-bd-8d.jpeg"
                alt="レトルトバラ1位"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="/images/e6-a5-bd-e5-a4-a9-e3-83-ac-e3-83-88-e3-83-ab-e3-83-88buta1-e4-bd-8d.jpeg"
                alt="レトルトBUTA1位"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3 justify-center mt-6 md:mt-8 lg:mt-12 px-4 max-w-sm mx-auto">
            <Button
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 text-base md:text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 w-full"
              onClick={() => scrollToSection("purchase")}
            >
              商品売場へ行く
            </Button>
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 text-sm md:text-base font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 w-full"
              onClick={() => scrollToSection("features")}
            >
              商品特徴をもっと知る
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-8 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12 text-gray-900">美味しさの魅力</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <Card className="overflow-hidden bg-white border-gray-200 shadow-md">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/e7-82-ad-e9-85-b8-e7-85-ae-e8-be-bc-e3-81-bf-e3-82-a2-e3-83-bc-e3-83-88-e3-83-9c-e3-83-bc-e3-83-89-201.jpg"
                  alt="低温長時間調理"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 text-gray-900">① 低温長時間調理 × 炭酸の力</h3>
                <p
                  className="text-gray-700 leading-relaxed"
                  style={{ wordBreak: "keep-all", lineBreak: "strict", overflowWrap: "break-word" }}
                >
                  丁寧に低温で時間をかけて煮込むことで、豚肉の旨味を逃さず閉じ込めます。さらに炭酸を加えることで豚特有の臭みを取り除き、肉をしっとり柔らかく仕上げました。ご家庭ではなかなか再現できない、プロの工夫です。
                </p>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="overflow-hidden bg-white border-gray-200 shadow-md">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/e8-82-b2-e3-81-a6-e3-81-9f-e3-81-9f-e3-82-8c-e3-82-a2-e3-83-bc-e3-83-88-e3-83-9c-e3-83-bc-e3-83-89-201.jpg"
                  alt="秘伝のタレ"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 text-gray-900">② 秘伝の"育てるタレ"</h3>
                <p
                  className="text-gray-700 leading-relaxed"
                  style={{ wordBreak: "keep-all", lineBreak: "strict", overflowWrap: "break-word" }}
                >
                  当店のチャーシューは、継ぎ足しで旨味を重ねた特製ダレに一晩漬け込んでいます。肉汁や旨味が溶け込んだ濃厚なタレは、ゼラチン状になるほど濃密。熱々の状態で漬け込むことで、肉の奥深くまでしっかり味が染み込みます。
                </p>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="overflow-hidden bg-white border-gray-200 shadow-md">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/e8-81-b7-e4-ba-ba-e3-81-ae-e6-8a-80-e3-82-a2-e3-83-bc-e3-83-88-e3-83-9c-e3-83-bc-e3-83-89-201.jpg"
                  alt="熟練職人の手仕事"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 text-gray-900">③ 熟練職人の手仕事</h3>
                <p
                  className="text-gray-700 leading-relaxed"
                  style={{ wordBreak: "keep-all", lineBreak: "strict", overflowWrap: "break-word" }}
                >
                  大量生産ではなく、職人が一つひとつ丁寧に仕込み。部位ごとの特性を見極め、余計な処理をせずに"豚肉そのものの美味しさ"を最大限に引き出しています。手間を惜しまないからこそ生まれる、専門店ならではの味わいです。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">世界基準で選び抜いた、上質な豚バラ肉</h2>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="relative aspect-[3/2] rounded-lg overflow-hidden shadow-md">
                <Image
                  src="/images/e8-b1-9a-e8-88-8e-e3-81-a8-e7-94-9f-e7-94-a3-e8-80-85-ef-bc-88-e7-94-9f-e6-88-90-ef-bc-89.jpeg"
                  alt="カナダ産豚肉の生産者と農場"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/2] rounded-lg overflow-hidden shadow-md">
                <Image
                  src="/images/e3-82-b9-e3-83-9a-e3-82-a4-e3-83-b3-e8-82-89-e8-b3-aa-e3-82-a2-e3-83-bc-e3-83-88-e3-83-9c-e3-83-bc-e3-83-89-201.jpg"
                  alt="豚バラ肉の断面"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="text-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                当店のチャーシューは、カナダ産チルド豚バラ肉を使用しています。赤身と脂のバランス、繊維のきめ、加熱耐性まで考慮し、チャーシューに最適な豚バラ肉を厳選しています。
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <h3 className="font-bold text-xl mb-3 text-gray-900">厳格な基準で管理された豚肉を使用</h3>
                  <p className="text-gray-700">
                    衛生管理、トレーサビリティ、品質基準を重視し、安定した品質を確保できる原料のみを採用しています。
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <h3 className="font-bold text-xl mb-3 text-gray-900">絶妙な赤身と脂身のバランス</h3>
                  <p className="text-gray-700">
                    ジューシーで旨味のある食感が特徴。加熱しても硬くなりにくく、長時間調理するチャーシューに適した特性を持っています。
                  </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <h3 className="font-bold text-xl mb-3 text-gray-900">日本の飲食業界でも高評価</h3>
                  <p className="text-gray-700">
                    ラーメン店や専門店の現場で培われた知見をもとに、日本の調理文化に合う原料選定を行っています。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section id="product" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">商品紹介</h2>
          <p className="text-xl text-center mb-12 text-gray-700">
            商品は大きく分けて <span className="font-bold text-amber-600">2種類</span> です。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto">
            <div className="text-center bg-white p-6 rounded-lg border border-gray-200 shadow-md">
              <h3 className="text-xl font-bold mb-2 text-gray-900">クオリティ重視の方</h3>
              <p className="text-lg text-gray-700">「冷凍チャーシュー」がおすすめ</p>
            </div>
            <div className="text-center bg-white p-6 rounded-lg border border-gray-200 shadow-md">
              <h3 className="text-xl font-bold mb-2 text-gray-900">コスパ重視の方</h3>
              <p className="text-lg text-gray-700">「レトルトチャーシュー」がおすすめ</p>
            </div>
          </div>

          {/* Frozen Products */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-8 text-blue-600">冷凍チャーシュー</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <Card className="overflow-hidden bg-white border-gray-200 shadow-md">
                <div className="relative aspect-square">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E6%A5%BD%E5%A4%A9%E7%94%A8%E3%82%B5%E3%83%A0%E3%83%8D%E3%82%A4%E3%83%AB%E7%94%BB%E5%83%8F%EF%BC%88%E3%82%AB%E3%83%83%E3%83%88%E6%B8%88%E3%81%BF700%EF%BC%89-01-ApOxBGR3NDAg8z77vcWgKUXg8rdDH5.jpg"
                    alt="カット済みチャーシュー700g"
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-3 text-gray-900">
                    ラーメン屋が作る本物のチャーシューカット済み700g
                  </h4>
                  <ul className="text-sm text-gray-700 space-y-2 mb-4">
                    <li>・扱いやすいカット済み＆小分け包装で、必要な分だけ解凍してすぐ使える便利さ。</li>
                    <li>・ラーメンのトッピングはもちろん、チャーハンや丼物にも相性抜群。</li>
                    <li>・「普段の食卓をワンランクアップ」させる万能チャーシュー。</li>
                  </ul>
                  <p className="text-2xl font-bold text-amber-600">4,290円（税・送料込）</p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden bg-white border-gray-200 shadow-md">
                <div className="relative aspect-square">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%E6%A5%BD%E5%A4%A9%E4%BB%96%E7%94%A8TOP%E7%94%BB%E5%83%8F%EF%BC%88%E8%A8%B3%E3%82%A2%E3%83%AA800%EF%BC%89-01-S02Ow7SufltnB2bfcVGjPAN8e5xs9B.jpg"
                    alt="訳ありチャーシュー800g"
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-3 text-gray-900">ラーメン屋が作る本物のチャーシュー訳あり800g</h4>
                  <ul className="text-sm text-gray-700 space-y-2 mb-4">
                    <li>・形が不揃いなだけで、味・品質は正規品と同じ。</li>
                    <li>・200g×4パックの小分けで保存も調理もラク。</li>
                    <li>・とにかく量を楽しみたい方におすすめ。</li>
                  </ul>
                  <p className="text-2xl font-bold text-amber-600">4,290円（税・送料込）</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Retort Products */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-8 text-yellow-600">レトルトチャーシュー</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <Card className="overflow-hidden bg-white border-gray-200 shadow-md">
                <div className="relative aspect-square">
                  <Image
                    src="/images/01amazon-e4-bb-a5-e5-a4-96top-e7-94-bb-e5-83-8f-ef-bc-88-e6-a5-b5-e5-8e-9a8-e6-9e-9a-ef-bc-89-01.jpg"
                    alt="極厚カットチャーシュー600g"
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-3 text-gray-900">レトルトチャーシュー極厚カット600g（8枚）</h4>
                  <ul className="text-sm text-gray-700 space-y-2 mb-4">
                    <li>・厚切りで豪快、まさに「ラーメン二郎」を思わせる存在感。</li>
                    <li>・自宅で二郎系を楽しみたい方にピッタリのガッツリ系商品。</li>
                    <li>・常温保存可能で、まとめ買い＆ストックにも便利。</li>
                  </ul>
                  <p className="text-2xl font-bold text-amber-600">3,240円（税・送料込）</p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden bg-white border-gray-200 shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <div className="relative aspect-square">
                  <Image
                    src="/images/e6-a5-bd-e5-a4-a9-e4-bb-96top1-01.jpg"
                    alt="中厚切りチャーシュー380g"
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-3 text-gray-900">
                    レトルトチャーシュー中厚切り380g（11枚-18枚）
                  </h4>
                  <ul className="text-sm text-gray-700 space-y-2 mb-4">
                    <li>・肩肉を中厚スライスにした食べやすいタイプ。</li>
                    <li>・インスタントラーメンやカップ麺に一枚のせるだけで、驚くほどリッチな一杯に。</li>
                    <li>・おつまみやおかずの一品としても気軽に使える"日常＋ちょっと贅沢"アイテム。</li>
                  </ul>
                  <p className="text-2xl font-bold text-amber-600">2,390円（税・送料込）</p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden bg-white border-gray-200 shadow-md">
                <div className="relative aspect-square">
                  <Image
                    src="/images/kiriotoshi-600g.jpg"
                    alt="レトルト切り落としチャーシュー600g"
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-3 text-gray-900">
                    レトルトチャーシュー切り落とし600g（100g×6袋）
                  </h4>
                  <ul className="text-sm text-gray-700 space-y-2 mb-4">
                    <li>・100g×6袋の小分け包装で、使いたい分だけ開けられて便利。</li>
                    <li>・特製たれ付き。ラーメン、丼、炒飯の具材にそのまま使えます。</li>
                    <li>・常温保存できるので、まとめ買い＆ストックにも最適。</li>
                  </ul>
                  <p className="text-2xl font-bold text-amber-600">2,950円（税・送料込）</p>
                  <a
                    href="https://kiriotoshi.aizubrandhall-lp.com/"
                    className="inline-block mt-3 text-sm font-medium text-amber-700 underline underline-offset-4 hover:text-amber-800"
                  >
                    切り落としチャーシューの詳細はこちら
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Related Product */}
          <div>
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">関連商品</h3>
            <div className="max-w-md mx-auto">
              <Card className="overflow-hidden bg-white border-gray-200 shadow-md">
                <div className="relative aspect-square">
                  <Image src="/images/tare.jpeg" alt="チャーシュー専用だれ" fill className="object-cover" />
                </div>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-3 text-gray-900">
                    ラーメン屋が作る本物のチャーシュー専用だれ（80cc × 3個セット）
                  </h4>
                  <ul className="text-sm text-gray-700 space-y-2 mb-4">
                    <li>・清酒・本みりんを使用し、雑味のない奥深い旨味を実現。</li>
                    <li>・会津ブランド館のチャーシューに最適な和風仕立て。</li>
                    <li>・そのままかけても、漬けて焼いても美味しく召し上がれます。</li>
                    <li>・常温保存が可能で、賞味期限は製造より3ヶ月。</li>
                  </ul>
                  <p className="text-2xl font-bold text-amber-600">1,000円（税・送料込）</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Eating Methods Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">美味しい食べ方</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* チャーシューメン */}
            <div className="text-center">
              <div className="relative aspect-square mb-4 rounded-lg overflow-hidden shadow-md">
                <Image
                  src="/images/e3-83-81-e3-83-a3-e3-83-bc-e3-82-b7-e3-83-a5-e3-83-bc-e3-83-a1-e3-83-b3.jpeg"
                  alt="チャーシューメン"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">チャーシューメン</h3>
              <p className="text-gray-700 leading-relaxed">チャーシューたっぷりで贅沢なひととき</p>
            </div>

            {/* 炒飯 */}
            <div className="text-center">
              <div className="relative aspect-square mb-4 rounded-lg overflow-hidden shadow-md">
                <Image src="/images/e7-82-92-e9-a3-af.jpeg" alt="チャーシュー炒飯" fill className="object-cover" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">チャーシュー炒飯</h3>
              <p className="text-gray-700 leading-relaxed">本物のチャーシューで作る炒飯はお店の味です</p>
            </div>

            {/* チャーシュー丼 */}
            <div className="text-center">
              <div className="relative aspect-square mb-4 rounded-lg overflow-hidden shadow-md">
                <Image
                  src="/images/e3-83-81-e3-83-a3-e3-83-bc-e3-82-b7-e3-83-a5-e3-83-bc-e4-b8-bc.jpeg"
                  alt="チャーシュー丼"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">チャーシュー丼</h3>
              <p className="text-gray-700 leading-relaxed">軽く炙れば最強のチャーシュー丼のできあがり</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-8 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-4 text-gray-900">お客様の声</h2>
          <p className="text-center text-gray-600 mb-8 md:mb-12 text-sm md:text-base px-2">
            これらは実際のECサイトに投稿されているものを抜粋させて頂きました。ご購入の際のご参考にどうぞ
          </p>

          <div className="space-y-4 md:space-y-6 max-w-4xl mx-auto">
            {reviews.map((review, i) => (
              <Card key={i} className="p-4 md:p-6 bg-white border-gray-200 shadow-sm">
                <div className="flex items-start gap-3 md:gap-4">
                  <Image
                    src="/images/e3-81-8a-e5-ae-a2-e6-a7-98-e3-81-ae-e5-a3-b0-e7-94-b7-e6-80-a7-e3-82-a4-e3-83-a9-e3-82-b9-e3-83-88-ef-bc-88ai-ef-bc-89.jpeg"
                    alt={`お客様 ${i + 1}`}
                    width={40}
                    height={40}
                    className="rounded-full w-8 h-8 md:w-12 md:h-12 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2 md:mb-3">
                      <h3 className="font-bold text-gray-900 text-sm md:text-base">お客様（{review.source}）</h3>
                      <div className="flex items-center gap-2">
                        <div className="flex text-amber-600 text-sm">
                          {[...Array(review.rating)].map((_, index) => (
                            <span key={index}>★</span>
                          ))}
                        </div>
                        <Badge
                          variant="outline"
                          className="text-xs border-gray-400 text-gray-600 hidden sm:inline-flex"
                        >
                          {review.product}を購入されたお客様
                        </Badge>
                        <Badge variant="outline" className="text-xs border-gray-400 text-gray-600 sm:hidden">
                          {review.product}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed text-sm md:text-base">「{review.comment}」</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src="/images/e9-80-81-e6-96-99-e7-84-a1-e6-96-99-01.jpeg"
                alt="送料無料 全国一律"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src="/images/e5-8d-b3-e6-97-a5-e7-99-ba-e9-80-81-01.jpeg"
                alt="即日配送"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Emotional Section */}
      <section className="py-16 bg-white text-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="relative aspect-square mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/images/e6-9c-ac-e7-89-a9-5b1-5d.jpeg"
                  alt="一人でラーメンを楽しむ"
                  fill
                  className="object-cover"
                />
              </div>
              <p
                className="text-lg leading-relaxed text-gray-700"
                style={{ wordBreak: "keep-all", lineBreak: "strict", overflowWrap: "break-word" }}
              >
                スーパーでは手に入らない"本物"を、自分の部屋でゆっくり味わう。至高の一杯がここにあります。
              </p>
            </div>

            <div className="text-center">
              <div className="relative aspect-square mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/images/e5-9b-a3-e3-82-89-e3-82-93-5b1-5d.jpeg"
                  alt="家族でラーメンを楽しむ"
                  fill
                  className="object-cover"
                />
              </div>
              <p
                className="text-lg leading-relaxed text-gray-700"
                style={{ wordBreak: "keep-all", lineBreak: "strict", overflowWrap: "break-word" }}
              >
                家族みんなで分け合える本物チャーシュー。食卓に団らんと絆を生む、特別な一皿です。
              </p>
            </div>

            <div className="text-center">
              <div className="relative aspect-square mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/images/e3-81-94-e8-a4-92-e7-be-8e-5b1-5d.jpeg"
                  alt="自分へのご褒美ラーメン"
                  fill
                  className="object-cover"
                />
              </div>
              <p
                className="text-lg leading-relaxed text-gray-700"
                style={{ wordBreak: "keep-all", lineBreak: "strict", overflowWrap: "break-word" }}
              >
                外食を減らしても贅沢はできる。物価高の今こそ、家で本格ラーメンを。頑張る自分へのご褒美に。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Purchase Section */}
      <section id="purchase" className="py-8 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-gray-900">ご購入はこちらから</h2>
          <p className="mb-8 text-center text-sm text-gray-700 md:mb-12">
            公式オンラインショップの価格は、各商品ページでご確認ください。
          </p>

          {/* Frozen Chashu Purchase Section */}
          <div className="mb-12 md:mb-16">
            <h3 className="text-2xl md:text-2xl font-bold text-center mb-6 md:mb-8 text-blue-600">冷凍チャーシュー</h3>
            <div className="mx-auto mb-6 grid max-w-3xl gap-3 sm:grid-cols-2">
              <OfficialProductLink
                href="https://www.aizubrandhall.com/view/item/000000000276"
                label="カット済み 700g（送料込み）"
              />
              <OfficialProductLink
                href="https://www.aizubrandhall.com/view/item/000000000277"
                label="訳あり 800g・200g×4個（送料込み）"
              />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
              {/* Yahoo Shopping */}
              <div className="bg-pink-100 p-4 md:p-6 rounded-lg border border-pink-200">
                <div className="text-center">
                  <a
                    href="https://store.shopping.yahoo.co.jp/aizubrandhall/a5b9a5bfa5.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="bg-white p-3 md:p-4 rounded-lg mb-3 md:mb-4 mx-auto max-w-xs hover:shadow-md transition-shadow">
                      <Image
                        src="/images/yahoo-e8-b3-bc-e5-85-a5-e3-83-9c-e3-82-bf-e3-83-b3-01.png"
                        alt="Yahoo!で購入"
                        width={200}
                        height={150}
                        className="object-contain mx-auto"
                      />
                    </div>
                  </a>
                  <h4 className="font-bold mb-2 text-gray-900 text-sm md:text-base">Yahoo!ショッピング</h4>
                  <p className="text-xs md:text-sm text-gray-600 mb-4">
                    PayPayポイントが貯まる使えるショッピングモールはこちら
                  </p>
                </div>
              </div>

              {/* Rakuten */}
              <div className="bg-blue-100 p-4 md:p-6 rounded-lg border border-blue-200">
                <div className="text-center">
                  <a
                    href="https://item.rakuten.co.jp/aizubrandhall/c/0000000024/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="bg-white p-3 md:p-4 rounded-lg mb-3 md:mb-4 mx-auto max-w-xs hover:shadow-md transition-shadow">
                      <Image
                        src="/images/e6-a5-bd-e5-a4-a9-e8-b3-bc-e5-85-a5-e3-83-9c-e3-82-bf-e3-83-b3-01.png"
                        alt="楽天で購入"
                        width={200}
                        height={150}
                        className="object-contain mx-auto"
                      />
                    </div>
                  </a>
                  <h4 className="font-bold mb-2 text-gray-900 text-sm md:text-base">楽天市場</h4>
                  <p className="text-xs md:text-sm text-gray-600 mb-4">
                    楽天ポイントが使える国内最大級のショッピングモールはこちら
                  </p>
                </div>
              </div>

              {/* Amazon */}
              <div className="bg-green-100 p-4 md:p-6 rounded-lg border border-green-200">
                <div className="text-center">
                  <a
                    href="https://www.amazon.co.jp/stores/page/485187F9-700A-4C89-85F3-3E4A7A7414EF"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="bg-white p-3 md:p-4 rounded-lg mb-3 md:mb-4 mx-auto max-w-xs hover:shadow-md transition-shadow">
                      <Image
                        src="/images/amazon-e8-b3-bc-e5-85-a5-e3-83-9c-e3-82-bf-e3-83-b3-01.png"
                        alt="Amazonで購入"
                        width={200}
                        height={150}
                        className="object-contain mx-auto"
                      />
                    </div>
                  </a>
                  <h4 className="font-bold mb-2 text-gray-900 text-sm md:text-base">Amazon</h4>
                  <p className="text-xs md:text-sm text-gray-600 mb-4">
                    世界最大のショッピングモールでのお買い物はこちら
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Retort Chashu Purchase Section */}
          <div className="mb-12 md:mb-16">
            <h3 className="text-2xl md:text-2xl font-bold text-center mb-6 md:mb-8 text-yellow-600">
              レトルトチャーシュー
            </h3>
            <div className="mx-auto mb-6 grid max-w-6xl gap-3 lg:grid-cols-3">
              <OfficialProductLink
                href="https://www.aizubrandhall.com/view/item/000000000080"
                label="極厚カット 600g・8枚（送料別）"
              />
              <OfficialProductLink
                href="https://www.aizubrandhall.com/view/item/000000000081"
                label="中厚切り 380g・11～18枚（送料別）"
              />
              <OfficialProductLink
                href="https://www.aizubrandhall.com/view/item/000000000006"
                label="切り落とし 100g×6袋（送料別）"
              />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
              {/* Yahoo Shopping */}
              <div className="bg-pink-100 p-4 md:p-6 rounded-lg border border-pink-200">
                <div className="text-center">
                  <a
                    href="https://store.shopping.yahoo.co.jp/aizubrandhall/b7e3b0c2a5.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="bg-white p-3 md:p-4 rounded-lg mb-3 md:mb-4 mx-auto max-w-xs hover:shadow-md transition-shadow">
                      <Image
                        src="/images/yahoo-e8-b3-bc-e5-85-a5-e3-83-9c-e3-82-bf-e3-83-b3-01.png"
                        alt="Yahoo!で購入"
                        width={200}
                        height={150}
                        className="object-contain mx-auto"
                      />
                    </div>
                  </a>
                  <h4 className="font-bold mb-2 text-gray-900 text-sm md:text-base">Yahoo!ショッピング</h4>
                  <p className="text-xs md:text-sm text-gray-600 mb-4">
                    PayPayポイントが貯まる使えるショッピングモールはこちら
                  </p>
                </div>
              </div>

              {/* Rakuten */}
              <div className="bg-blue-100 p-4 md:p-6 rounded-lg border border-blue-200">
                <div className="text-center">
                  <a
                    href="https://item.rakuten.co.jp/aizubrandhall/c/0000000016/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="bg-white p-3 md:p-4 rounded-lg mb-3 md:mb-4 mx-auto max-w-xs hover:shadow-md transition-shadow">
                      <Image
                        src="/images/e6-a5-bd-e5-a4-a9-e8-b3-bc-e5-85-a5-e3-83-9c-e3-82-bf-e3-83-b3-01.png"
                        alt="楽天で購入"
                        width={200}
                        height={150}
                        className="object-contain mx-auto"
                      />
                    </div>
                  </a>
                  <h4 className="font-bold mb-2 text-gray-900 text-sm md:text-base">楽天市場</h4>
                  <p className="text-xs md:text-sm text-gray-600 mb-4">
                    楽天ポイントが使える国内最大級のショッピングモールはこちら
                  </p>
                </div>
              </div>

              {/* Amazon */}
              <div className="bg-green-100 p-4 md:p-6 rounded-lg border border-green-200">
                <div className="text-center">
                  <a
                    href="https://www.amazon.co.jp/stores/page/222C75F5-2370-44E0-8D9A-B26A33B10DCA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="bg-white p-3 md:p-4 rounded-lg mb-3 md:mb-4 mx-auto max-w-xs hover:shadow-md transition-shadow">
                      <Image
                        src="/images/amazon-e8-b3-bc-e5-85-a5-e3-83-9c-e3-82-bf-e3-83-b3-01.png"
                        alt="Amazonで購入"
                        width={200}
                        height={150}
                        className="object-contain mx-auto"
                      />
                    </div>
                  </a>
                  <h4 className="font-bold mb-2 text-gray-900 text-sm md:text-base">Amazon</h4>
                  <p className="text-xs md:text-sm text-gray-600 mb-4">
                    世界最大のショッピングモールでのお買い物はこちら
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto mb-10 max-w-xl">
            <OfficialProductLink
              href="https://www.aizubrandhall.com/view/item/000000000082"
              label="チャーシュー専用だれ 80cc×3個（送料別）"
            />
          </div>

          <div className="text-center mb-8">
            <p className="text-lg font-bold text-gray-900 mb-4">
              この商品は「会津ブランド館」が製造・販売・発送を行っています。
            </p>
          </div>

          {/* Store Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-8">
            {/* Store Details */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">店舗案内</h3>
              <div className="space-y-2 text-gray-700">
                <p>
                  <span className="font-semibold">会津ブランド館</span>
                </p>
                <p>〒965-0044</p>
                <p>福島県会津若松市七日町6-15</p>
                <p>TEL: 0242-25-1441</p>
                <p>営業時間: 11時〜16時</p>
                <p>定休日: 12月31日・1月1日</p>
                <p className="text-sm text-gray-600">（年末年始はお休みさせて頂きます）</p>
              </div>
            </div>

            {/* Store Image */}
            <div className="relative aspect-video overflow-hidden shadow-md">
              <Image
                src="/images/e4-bc-9a-e6-b4-a5-e3-83-96-e3-83-a9-e3-83-b3-e3-83-89-e9-a4-a8-e5-a4-96-e8-a6-b3.jpeg"
                alt="会津ブランド館の外観"
                fill
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Google Map */}
          <div className="max-w-4xl mx-auto">
            <h3 className="text-xl font-bold mb-4 text-gray-900 text-center">店舗所在地</h3>
            <div className="relative aspect-video overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3141.234567890123!2d139.9287654321098!3d37.4951234567890!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5f85a1a1a1a1a1a1%3A0x1a1a1a1a1a1a1a1a!2z44CSOTY1LTAwNDQg56aP5bO25aSa5Lya5rSl5p2-5biC5LiD5pel55S677yW4oiS77yR77yV!5e0!3m2!1sja!2sjp!4v1640995200000!5m2!1sja!2sjp"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="会津ブランド館の地図"
                className="absolute inset-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">© 2025 AIZU BRAND HALL. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
